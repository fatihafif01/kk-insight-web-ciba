import { createClient, SupabaseClient } from '@supabase/supabase-js';
import type { Session } from '@supabase/supabase-js';

// Lazily create the Supabase client. Next.js renders client components on
// the server too (for the initial HTML), so creating this eagerly at module
// load time can crash the build if env vars aren't available in that pass.
let _supabase: SupabaseClient | null = null;

function getSupabase(): SupabaseClient {
  if (_supabase) return _supabase;
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || '';
  const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || '';
  _supabase = createClient(supabaseUrl, supabaseAnonKey, {
    auth: { persistSession: true, autoRefreshToken: true },
  });
  return _supabase;
}

// Proxy keeps the existing `supabase.auth.xxx()` call sites working
// unchanged, while deferring actual client creation until first use.
export const supabase: SupabaseClient = new Proxy({} as SupabaseClient, {
  get(_target, prop: keyof SupabaseClient) {
    return getSupabase()[prop];
  },
});

let cachedSession: Session | null = null;

export function setToken(_token: string | null) {
  // No-op: Supabase client manages its own session
}

export async function initSession(): Promise<Session | null> {
  const { data } = await supabase.auth.getSession();
  cachedSession = data.session;
  return cachedSession;
}

export function getAccessToken(): string | null {
  return cachedSession?.access_token || null;
}

export type AuthUser = {
  id: string;
  email: string;
  role: import('@/types').Role;
  approval_status: string;
  full_name: string;
  research_group_id: string | null;
  lab_id: string | null;
};

async function fetchProfile(userId: string): Promise<AuthUser | null> {
  const { data: profile, error } = await supabase
    .from('profiles')
    .select('role, approval_status, research_group_id, lab_id, full_name')
    .eq('user_id', userId)
    .maybeSingle();
  if (error) return null;
  return {
    id: userId,
    email: cachedSession?.user?.email || '',
    role: (profile?.role || 'ppm') as import('@/types').Role,
    approval_status: profile?.approval_status || 'pending',
    full_name: profile?.full_name || cachedSession?.user?.user_metadata?.full_name || '',
    research_group_id: profile?.research_group_id || null,
    lab_id: profile?.lab_id || null,
  };
}

export const api = {
  auth: {
    signIn: async (email: string, password: string) => {
      const { data, error } = await supabase.auth.signInWithPassword({ email, password });
      if (error) throw new Error('Email atau kata sandi belum dapat diproses.');
      cachedSession = data.session;
      const user = data.user ? await fetchProfile(data.user.id) : null;
      return { session: data.session, user };
    },
    signUp: async (email: string, password: string, fullName: string, role: string) => {
      const { data, error } = await supabase.auth.signUp({
        email,
        password,
        options: { data: { full_name: fullName, role } },
      });
      if (error) throw new Error('Pendaftaran belum dapat diproses. Periksa kembali data Anda.');
      return {
        user: data.user ? { id: data.user.id, email: data.user.email } : null,
        session: data.session,
        message: data.session
          ? 'Akun berhasil dibuat dan sedang menunggu persetujuan KK Insight.'
          : 'Akun berhasil dibuat. Silakan masuk setelah proses verifikasi akun selesai.',
      };
    },
    signOut: async () => {
      await supabase.auth.signOut();
      cachedSession = null;
      return { success: true };
    },
    me: async () => {
      const { data } = await supabase.auth.getSession();
      cachedSession = data.session;
      if (!data.session?.user) return null;
      return fetchProfile(data.session.user.id);
    },
  },
  profiles: {
    getPending: async () => {
      const { data, error } = await supabase
        .from('profiles')
        .select('id, full_name, role, approval_status, created_at')
        .eq('approval_status', 'pending')
        .order('created_at', { ascending: true });
      if (error) throw new Error('Daftar akun belum dapat dimuat.');
      return data;
    },
    approve: async (id: string, approved: boolean) => {
      const { data, error } = await supabase.rpc('fn_approve_profile', { p_profile_id: id, p_approved: approved });
      if (error) throw new Error('Status akun belum dapat diperbarui.');
      return data;
    },
    updateMe: async (full_name: string) => {
      const { data: session } = await supabase.auth.getSession();
      if (!session.session?.user) throw new Error('Sesi tidak ditemukan.');
      const { data, error } = await supabase
        .from('profiles')
        .update({ full_name })
        .eq('user_id', session.session.user.id)
        .select('id, full_name, role, approval_status, research_group_id, lab_id')
        .maybeSingle();
      if (error) throw new Error('Profil belum dapat diperbarui.');
      return data;
    },
    getGroups: async () => {
      const { data, error } = await supabase
        .from('research_groups')
        .select('id, name, code')
        .order('name');
      if (error) throw new Error('Data kelompok keahlian belum dapat dimuat.');
      return data;
    },
    getLabs: async () => {
      const { data, error } = await supabase
        .from('labs')
        .select('id, name, research_group_id')
        .order('name');
      if (error) throw new Error('Data lab belum dapat dimuat.');
      return data;
    },
  },
  news: {
    getPublic: async (limit?: number) => {
      const { data, error } = await supabase
        .from('news')
        .select('id, category, title, excerpt, cover_image_path, created_at')
        .eq('status', 'approved')
        .order('created_at', { ascending: false })
        .limit(limit || 4);
      if (error) throw new Error('Berita belum dapat dimuat.');
      const covers = await getSignedCoverUrls(data);
      return { items: data, covers };
    },
    getPublicById: async (id: string) => {
      const { data: item, error } = await supabase
        .from('news')
        .select('id, category, title, excerpt, body, cover_image_path, status, created_at')
        .eq('id', id)
        .maybeSingle();
      if (error) throw new Error('Berita belum dapat dimuat.');
      if (!item || item.status !== 'approved') return { item: null, coverUrl: null, related: [], relatedCovers: {} };
      let coverUrl: string | null = null;
      if (item.cover_image_path) coverUrl = await getSignedCoverUrl(item.cover_image_path);
      const { data: related } = await supabase
        .from('news')
        .select('id, category, title, excerpt, cover_image_path, created_at')
        .eq('status', 'approved')
        .neq('id', id)
        .order('created_at', { ascending: false })
        .limit(4);
      const relatedCovers = await getSignedCoverUrls(related || []);
      return { item, coverUrl, related: related || [], relatedCovers };
    },
    getAll: async () => {
      const { data, error } = await supabase
        .from('news')
        .select('id, category, title, excerpt, body, cover_image_path, research_group_id, lab_id, status, rejection_note, created_at')
        .order('created_at', { ascending: false });
      if (error) throw new Error('Berita belum dapat dimuat.');
      const covers = await getSignedCoverUrls(data);
      return { items: data, covers };
    },
    create: async (data: Record<string, unknown>) => {
      const { data: result, error } = await supabase
        .from('news')
        .insert({ ...data, status: 'draft' })
        .select()
        .maybeSingle();
      if (error) throw new Error('Berita belum dapat disimpan.');
      return result;
    },
    update: async (id: string, data: Record<string, unknown>) => {
      const { data: result, error } = await supabase
        .from('news')
        .update(data)
        .eq('id', id)
        .select()
        .maybeSingle();
      if (error) throw new Error('Berita belum dapat diperbarui.');
      return result;
    },
    delete: async (id: string) => {
      const { error } = await supabase.from('news').delete().eq('id', id);
      if (error) throw new Error('Berita belum dapat dihapus.');
      return { success: true };
    },
    submit: async (id: string) => {
      const { data, error } = await supabase
        .from('news')
        .update({ status: 'pending' })
        .eq('id', id)
        .select()
        .maybeSingle();
      if (error) throw new Error('Berita belum dapat diajukan.');
      return data;
    },
    approve: async (id: string, approved: boolean, rejection_note?: string) => {
      const { data, error } = await supabase.rpc('fn_approve_news', {
        p_news_id: id,
        p_approved: approved,
        p_rejection_note: approved ? null : (rejection_note || 'Mohon lengkapi materi berita sebelum diajukan kembali.'),
      });
      if (error) throw new Error('Persetujuan belum dapat diproses.');
      return data;
    },
  },
  publications: {
    getAll: async () => {
      const { data, error } = await supabase
        .from('publications')
        .select('id, title, authors, external_authors, journal_or_proceeding, publication_type, article_url, loa_url, year')
        .order('year', { ascending: false })
        .order('created_at', { ascending: false });
      if (error) throw new Error('Data publikasi belum dapat dimuat.');
      return data;
    },
    getRecent: async () => {
      const { data, error } = await supabase
        .from('publications')
        .select('id, title, authors, external_authors, journal_or_proceeding, publication_type, article_url, loa_url, year')
        .order('created_at', { ascending: false })
        .limit(5);
      if (error) throw new Error('Data publikasi belum dapat dimuat.');
      return data;
    },
    create: async (data: Record<string, unknown>) => {
      const { data: result, error } = await supabase
        .from('publications')
        .insert(data)
        .select()
        .maybeSingle();
      if (error) throw new Error('Publikasi belum tersimpan.');
      return result;
    },
    bulkCreate: async (rows: Record<string, unknown>[]) => {
      const { error } = await supabase.from('publications').insert(rows);
      if (error) throw new Error('Data dari file Excel belum dapat disimpan.');
      return { count: rows.length };
    },
    delete: async (id: string) => {
      const { error } = await supabase.from('publications').delete().eq('id', id);
      if (error) throw new Error('Publikasi tidak dapat dihapus.');
      return { success: true };
    },
  },
  storage: {
    uploadCover: async (file: File) => {
      const { data: session } = await supabase.auth.getSession();
      const userId = session.session?.user?.id;
      if (!userId) throw new Error('Sesi tidak ditemukan.');
      const ext = file.name.split('.').pop()?.toLowerCase() || 'jpg';
      const filePath = `${userId}/${crypto.randomUUID()}.${ext}`;
      const { error } = await supabase.storage
        .from('news-covers')
        .upload(filePath, file, { contentType: file.type, upsert: false });
      if (error) throw new Error('Foto belum dapat diunggah.');
      return { path: filePath };
    },
    uploadMemberPhoto: async (file: File) => {
      const { data: session } = await supabase.auth.getSession();
      const userId = session.session?.user?.id;
      if (!userId) throw new Error('Sesi tidak ditemukan.');
      const ext = file.name.split('.').pop()?.toLowerCase() || 'jpg';
      const filePath = `${userId}/${crypto.randomUUID()}.${ext}`;
      const { error } = await supabase.storage
        .from('lab-member-photos')
        .upload(filePath, file, { contentType: file.type, upsert: false });
      if (error) throw new Error('Foto anggota belum dapat diunggah.');
      return { path: filePath };
    },
    getMemberPhotoUrl: (path: string) => {
      const { data } = supabase.storage.from('lab-member-photos').getPublicUrl(path);
      return data.publicUrl;
    },
  },
  members: {
    getByLab: async (labId: string) => {
      const { data, error } = await supabase
        .from('lab_members')
        .select('id, lab_id, full_name, expertise, photo_path, scholar_url, scopus_url, display_order, created_at')
        .eq('lab_id', labId)
        .order('display_order', { ascending: true })
        .order('created_at', { ascending: true });
      if (error) throw new Error('Data anggota belum dapat dimuat.');
      return (data || []).map((m) => ({
        ...m,
        photo_url: m.photo_path ? api.storage.getMemberPhotoUrl(m.photo_path) : null,
      }));
    },
    create: async (labId: string, member: { full_name: string; expertise?: string; photo_path?: string; scholar_url?: string; scopus_url?: string }) => {
      const { data: result, error } = await supabase
        .from('lab_members')
        .insert({ lab_id: labId, ...member })
        .select()
        .maybeSingle();
      if (error) throw new Error('Anggota belum dapat ditambahkan.');
      return result;
    },
    update: async (id: string, data: Record<string, unknown>) => {
      const { data: result, error } = await supabase
        .from('lab_members')
        .update(data)
        .eq('id', id)
        .select()
        .maybeSingle();
      if (error) throw new Error('Data anggota belum dapat diperbarui.');
      return result;
    },
    delete: async (id: string) => {
      const { error } = await supabase.from('lab_members').delete().eq('id', id);
      if (error) throw new Error('Anggota belum dapat dihapus.');
      return { success: true };
    },
  },
};

async function getSignedCoverUrl(path: string): Promise<string | null> {
  const { data } = await supabase.storage.from('news-covers').createSignedUrl(path, 3600);
  return data?.signedUrl || null;
}

async function getSignedCoverUrls(items: { id: string; cover_image_path: string | null }[]): Promise<Record<string, string>> {
  const result: Record<string, string> = {};
  await Promise.all(
    items.filter((i) => i.cover_image_path).map(async (item) => {
      const url = await getSignedCoverUrl(item.cover_image_path!);
      if (url) result[item.id] = url;
    }),
  );
  return result;
}
