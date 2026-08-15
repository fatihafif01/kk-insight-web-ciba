import {
  BarChart3, FlaskConical, Handshake, Lightbulb, Layers3, Newspaper, ShieldCheck, Users,
  Cpu, Database, Palette, Network, Brain, Code2,
  Smartphone, Eye, Activity, Wifi, Radio, Waves, Gauge,
} from 'lucide-react';
import type { Program, RoleInfo, Role, SubKK, Partner, ExpertiseArea } from '@/types';

export const images = {
  hero: 'https://b856188.assetcdn.net/2.0/856188/wp-content/uploads/2025/07/TUNC-2_-scaled.png?lossy=2&strip=1&webp=1',
  research: 'https://b856188.assetcdn.net/2.0/856188/wp-content/uploads/2023/01/01-18-Telkom-University-Kini-Miliki-Pusat-Unggulan-IPTEKS-1200x600.jpg?lossy=2&strip=1&webp=1',
  community: 'https://b856188.assetcdn.net/2.0/856188/wp-content/uploads/2024/09/Telkom-University-Jakarta.png?lossy=2&strip=1&webp=1',
  innovation: 'https://b856188.assetcdn.net/856188/wp-content/uploads/2026/07/Computer-Equipped-scaled.png?lossy=2&strip=1&webp=1',
  partners: 'https://b856188.assetcdn.net/2.0/856188/wp-content/uploads/2024/09/Telkom-University-Bandung-Main-Campus.png?lossy=2&strip=1&webp=1',
};

export const programs: Program[] = [
  { icon: FlaskConical, number: '01', title: 'Penelitian', copy: 'Mengembangkan riset strategis di bidang kecerdasan buatan, data, keamanan siber, dan teknologi digital yang menjawab kebutuhan nyata masyarakat dan industri.', image: images.research },
  { icon: Users, number: '02', title: 'Abdimas', copy: 'Membawa pengetahuan dan teknologi lebih dekat kepada masyarakat melalui program pemberdayaan, pelatihan, dan pendampingan berkelanjutan.', image: images.community },
  { icon: Lightbulb, number: '03', title: 'Inovasi', copy: 'Mengubah temuan riset menjadi prototipe, kekayaan intelektual, dan solusi yang siap diuji serta diterapkan.', image: images.innovation },
  { icon: Handshake, number: '04', title: 'Mitra Industri', copy: 'Membangun kolaborasi akademik dan industri untuk menciptakan talenta, layanan, serta produk digital yang unggul.', image: images.partners },
];

export const roles: RoleInfo[] = [
  { title: 'KK Insight', subtitle: 'Pusat kendali riset & inovasi', icon: Layers3, copy: 'Arah strategis, publikasi, program unggulan, dan kolaborasi institusi.', dashboard: 'Ringkasan seluruh ekosistem', permissions: ['Kelola seluruh data riset', 'Kelola mitra industri', 'Kelola kelompok keahlian dan lab'] },
  { title: 'Sub KK', subtitle: 'Kelompok keahlian', icon: BarChart3, copy: 'Agenda riset, anggota, luaran, dan kegiatan pada bidang keahlian.', dashboard: 'Ruang kerja kelompok keahlian', permissions: ['Kelola proyek penelitian', 'Kelola program abdimas', 'Kelola lab dalam kelompok'] },
  { title: 'Kepala Lab Riset', subtitle: 'Laboratorium & eksperimen', icon: ShieldCheck, copy: 'Proyek laboratorium, perangkat, tim peneliti, dan hasil eksperimen.', dashboard: 'Ruang kerja laboratorium', permissions: ['Kelola proyek dan eksperimen', 'Kelola luaran inovasi', 'Pantau aktivitas anggota lab'] },
  { title: 'PPM', subtitle: 'Pengelola publikasi & berita', icon: Newspaper, copy: 'Mengelola berita Penelitian, Abdimas, Inovasi, dan Mitra Industri.', dashboard: 'Pusat publikasi & berita', permissions: ['Kelola seluruh berita', 'Kelola foto dan publikasi', 'Pantau status persetujuan'] },
];

export const roleLabels: Record<Role, string> = { kk_insight: 'KK Insight', sub_kk: 'Sub KK', kepala_lab: 'Kepala Lab Riset', ppm: 'PPM' };

export const researchAreas = ['Artificial Intelligence', 'Cybersecurity', 'Data & Decision Intelligence', 'Human-Centered Computing', 'Smart Technology'];

export const expertiseAreas: ExpertiseArea[] = [
  {
    icon: Brain,
    title: 'Intelligent Systems & AI',
    short: 'AI • IoT • Knowledge Engineering',
    desc: 'Sistem cerdas, kecerdasan buatan, dan Internet of Things yang adaptif — mengubah pengetahuan ahli menjadi teknologi yang berpikir dan belajar bersama manusia.',
    labs: [
      { name: 'IDEAS Lab', subKK: 'TI & IF', subKKColor: '#00529B' },
      { name: 'INCOM Lab', subKK: 'TT CONNECT', subKKColor: '#E60012' },
    ],
  },
  {
    icon: ShieldCheck,
    title: 'Cybersecurity & Digital Forensics',
    short: 'Security • Forensics • Trust',
    desc: 'Keamanan siber, forensik digital, dan rekayasa kepercayaan — melindungi, menyelidiki, dan membangun sistem yang tangguh terhadap ancaman era digital.',
    labs: [
      { name: 'CORE Lab', subKK: 'TI & IF', subKKColor: '#00529B' },
    ],
  },
  {
    icon: Database,
    title: 'Data & Decision Intelligence',
    short: 'Analytics • Software Engineering • Governance',
    desc: 'Eksplorasi data, analitik translasional, dan tata kelola teknologi informasi — menerjemahkan data menjadi keputusan dan sistem yang berdampak.',
    labs: [
      { name: 'DELTA', subKK: 'Sistem Informasi', subKKColor: '#1A1A1A' },
      { name: 'SAGE', subKK: 'Sistem Informasi', subKKColor: '#1A1A1A' },
    ],
  },
  {
    icon: Network,
    title: 'Communication & Connectivity',
    short: 'Wireless • RF • Optics • Multimedia',
    desc: 'Jaringan nirkabel, elektromagnetika, komunikasi optik, dan multimedia — membangun konektivitas masa depan dari gelombang hingga serat cahaya.',
    labs: [
      { name: 'AETHER Lab', subKK: 'TT CONNECT', subKKColor: '#E60012' },
      { name: 'WiOP Lab', subKK: 'TT CONNECT', subKKColor: '#E60012' },
      { name: 'MOTION Lab', subKK: 'TT CONNECT', subKKColor: '#E60012' },
    ],
  },
  {
    icon: Eye,
    title: 'Human-Centered Visual Computing',
    short: 'Visual Design • Media Interaction',
    desc: 'Desain komunikasi visual dan interaksi media — merancang pengalaman yang bermakna, memikat, dan berpihak pada manusia di setiap titik sentuh.',
    labs: [
      { name: 'VISION', subKK: 'DKV', subKKColor: '#E89000' },
      { name: 'AVISTA', subKK: 'DKV', subKKColor: '#E89000' },
    ],
  },
];

const createLabNews = (name: string, focus: string) => [
  { title: `${name} membuka agenda kolaborasi riset ${focus}`, date: '12 Juli 2026', category: 'Kegiatan', summary: 'Ruang kolaborasi terbuka bagi mahasiswa, peneliti, dan mitra untuk mengembangkan gagasan riset terapan.' },
  { title: `Dari laboratorium: fokus riset terbaru ${name}`, date: '28 Juni 2026', category: 'Riset', summary: 'Pembaruan fokus, proyek, dan peluang keterlibatan dalam ekosistem riset laboratorium.' },
];

export const subKKs: SubKK[] = [
  {
    code: 'TT',
    name: 'TT CONNECT',
    fullName: 'Communication, Networks, Electromagnetics, Telecommunications',
    icon: Network,
    color: '#E60012',
    image: 'https://jakarta.telkomuniversity.ac.id/wp-content/uploads/2023/11/labor-fiber-A.webp',
    focus: 'Riset komunikasi, jaringan, elektromagnetika, dan telekomunikasi untuk konektivitas masa depan.',
    coordinator: 'Andri Agustav Wirabudi, S.T., M.T., Ph.D.',
    coordinatorPhoto: '',
    labs: [
      { name: 'INCOM Lab', fullName: 'Intelligent Communication System & AIoT', leader: 'Seshariana Rahma Melati, S.T., M.T.', leaderPhoto: '', dbId: '5f831cc0-fd76-4d32-adf0-f40ad3ffd61c', initials: 'SR', icon: Network, desc: 'Sistem komunikasi cerdas dan integrasi Artificial Intelligence of Things.', philosophy: 'Menghubungkan kecerdasan buatan dengan perangkat IoT untuk menciptakan ekosistem komunikasi yang adaptif dan otonom.', image: 'https://b856188.assetcdn.net/856188/wp-content/uploads/2026/07/Computer-Equipped-scaled.png?lossy=2&strip=1&webp=1', news: createLabNews('INCOM Lab', 'komunikasi cerdas dan AIoT') },
      { name: 'AETHER Lab', fullName: 'Electromagnetics, RF & Antenna', leader: 'Kamelia, S.T., MSc, Ph.D.', leaderPhoto: '', dbId: 'a21abf5b-134f-48e8-8804-8a09e565772f', initials: 'KA', icon: Activity, desc: 'Elektromagnetika, radio frequency, dan pengembangan antena.', philosophy: 'Menjelajahi gelombang elektromagnetik sebagai jembatan tak terlihat yang menghubungkan dunia digital dan fisik.', image: 'https://jakarta.telkomuniversity.ac.id/wp-content/uploads/2023/11/labor-fiber-A.webp', news: createLabNews('AETHER Lab', 'elektromagnetika, RF, dan antena') },
      { name: 'WiOP Lab', fullName: 'Wireless, Optical & Photonics', leader: 'Putri Rahmawati, S.T., M.T.', leaderPhoto: '', dbId: '896a5eec-97a2-4354-9e51-bcba3b91bf98', initials: 'PR', icon: Cpu, desc: 'Teknologi wireless, komunikasi optik, dan fotonika.', philosophy: 'Cahaya sebagai pembawa informasi — memanfaatkan foton dan serat optik untuk konektivitas berkecepatan tinggi.', image: 'https://b856188.assetcdn.net/856188/wp-content/uploads/2026/07/Teaching-Spaces-Modern-Audiovisual-scaled.png?lossy=2&strip=1&webp=1', news: createLabNews('WiOP Lab', 'wireless, optik, dan fotonika') },
      { name: 'MOTION Lab', fullName: 'Multimedia & Management Telecommunication', leader: 'Lia Hafiza, S.T., M.T.', leaderPhoto: '', dbId: 'ce29c191-9d03-48ed-984a-2a9601aedab6', initials: 'LH', icon: Smartphone, desc: 'Multimedia dan manajemen sistem telekomunikasi.', philosophy: 'Menggerakkan multimedia dan tata kelola telekomunikasi sebagai sistem yang hidup dan berdampak.', image: 'https://io.telkomuniversity.ac.id/wp-content/uploads/2024/08/School-Of-Computing.jpg', news: createLabNews('MOTION Lab', 'multimedia dan manajemen telekomunikasi') },
    ],
  },
  {
    code: 'DKV',
    name: 'DKV',
    fullName: 'Desain Komunikasi Visual',
    icon: Palette,
    color: '#E89000',
    image: 'https://b856188.assetcdn.net/2.0/856188/wp-content/uploads/2024/09/Telkom-University-Jakarta.png?lossy=2&strip=1&webp=1',
    focus: 'Riset desain komunikasi visual, media terapan, dan interaksi visual yang relevan dengan kebutuhan masyarakat.',
    coordinator: 'Apsari Wiba Pamela, S.Ds., M.Ds.',
    coordinatorPhoto: '',
    labs: [
      { name: 'VISION', fullName: 'Visual Communication & Design', leader: 'Ogya Adwidtiya Janitra, S.Ds., M.Ds.', leaderPhoto: '', dbId: '027d57d0-0ab5-4294-8005-e409508712e5', initials: 'OJ', icon: Eye, desc: 'Komunikasi visual, identitas, dan perancangan desain.', philosophy: 'Setiap karya visual adalah jendela makna — merancang identitas yang berbicara tanpa kata.', image: 'https://io.telkomuniversity.ac.id/wp-content/uploads/2024/08/School-Of-Computing.jpg', news: createLabNews('VISION', 'komunikasi visual dan desain') },
      { name: 'AVISTA', fullName: 'Applied Visual & Media Interaction', leader: 'Raden Daru Ramadinoto, S.I.Kom., M.Ds.', leaderPhoto: '', dbId: 'afc1e33d-874a-40cd-b432-658c8e074916', initials: 'RD', icon: Palette, desc: 'Visual terapan dan interaksi media untuk pengalaman yang bermakna.', philosophy: 'Pertemuan visual dan interaksi menciptakan pengalaman yang memikat dan bermakna bagi penggunanya.', image: 'https://b856188.assetcdn.net/856188/wp-content/uploads/2026/07/Teaching-Spaces-Modern-Audiovisual-scaled.png?lossy=2&strip=1&webp=1', news: createLabNews('AVISTA', 'visual terapan dan interaksi media') },
    ],
  },
  {
    code: 'TI&IF',
    name: 'TI & IF',
    fullName: 'Teknologi Informasi & Informatika',
    icon: ShieldCheck,
    color: '#00529B',
    image: 'https://b856188.assetcdn.net/856188/wp-content/uploads/2026/07/Computer-Equipped-scaled.png?lossy=2&strip=1&webp=1',
    focus: 'Riset inovasi digital, keamanan siber, analitik, forensik, dan rekayasa informatika.',
    coordinator: 'Aries Saifudin, S.T., M.Kom.',
    coordinatorPhoto: '',
    researchGroup: { name: 'I-SAFE Lab', fullName: 'Innovation – Security – Analytics – Forensics – Engineering Laboratory', coordinator: 'Aries Saifudin, S.T., M.Kom.' },
    labs: [
      { name: 'CORE Lab', fullName: 'Cybersecurity and Digital Forensic Research Excellence Laboratory', leader: 'Agung Kurniawan, S.Kom., M.S.F.', leaderPhoto: '', dbId: 'c654facd-c53a-4613-97ad-aefdd53fbdcb', initials: 'AK', icon: ShieldCheck, desc: 'Keamanan siber dan forensik digital untuk sistem yang tangguh.', philosophy: 'Menjaga kepercayaan di era digital — melindungi, menyelidiki, dan membangun sistem yang tangguh terhadap ancaman.', image: 'https://b856188.assetcdn.net/2.0/856188/wp-content/uploads/2023/01/01-18-Telkom-University-Kini-Miliki-Pusat-Unggulan-IPTEKS-1200x600.jpg?lossy=2&strip=1&webp=1', news: createLabNews('CORE Lab', 'keamanan siber dan forensik digital') },
      { name: 'IDEAS Lab', fullName: 'Innovation in Digital and Expert AI Systems Laboratory', leader: 'Devan Junesco Vresdian, S.ST., M.Sc.Eng.', leaderPhoto: '', dbId: '001c1093-64ec-4c45-95ec-5b95c92337e9', initials: 'DV', icon: Brain, desc: 'Inovasi digital dan sistem AI berbasis pengetahuan ahli.', philosophy: 'Mengubah pengetahuan ahli menjadi sistem cerdas yang mampu berpikir, belajar, dan berinovasi bersama manusia.', image: 'https://b856188.assetcdn.net/856188/wp-content/uploads/2026/07/Computer-Equipped-scaled.png?lossy=2&strip=1&webp=1', news: createLabNews('IDEAS Lab', 'inovasi digital dan sistem AI ahli') },
    ],
  },
  {
    code: 'SI',
    name: 'Sistem Informasi',
    fullName: 'Sub-KK Sistem Informasi',
    icon: Database,
    color: '#1A1A1A',
    image: 'https://b856188.assetcdn.net/856188/wp-content/uploads/2026/07/Teaching-Spaces-Modern-Audiovisual-scaled.png?lossy=2&strip=1&webp=1',
    focus: 'Riset tata kelola teknologi informasi, rekayasa sistem, eksplorasi data, dan analitik translasional.',
    coordinator: 'Koordinator Sub-KK Sistem Informasi',
    coordinatorPhoto: '',
    labs: [
      { name: 'SAGE', fullName: 'Software and IT Governance Engineering', leader: 'Deki Satria, S.T., M.Kom.', leaderPhoto: '', dbId: '03f9860b-e774-4d5e-845c-df7196a2422a', initials: 'DS', icon: Code2, desc: 'Rekayasa perangkat lunak dan tata kelola teknologi informasi.', philosophy: 'Perangkat lunak yang baik lahir dari tata kelola yang kuat — kode, proses, dan strategi yang sejalan.', image: 'https://b856188.assetcdn.net/856188/wp-content/uploads/2026/07/Computer-Equipped-scaled.png?lossy=2&strip=1&webp=1', news: createLabNews('SAGE', 'rekayasa perangkat lunak dan tata kelola TI') },
      { name: 'DELTA', fullName: 'Data Exploration, Learning & Translational Analytics Lab', leader: 'Arif Rahman Hakim, S.Kom., M.Kom.', leaderPhoto: '', dbId: '2f040a23-a31d-4768-a3de-dc3911860f71', initials: 'AR', icon: Database, desc: 'Eksplorasi data, pembelajaran, dan analitik translasional.', philosophy: 'Setiap data menyimpan cerita — menggali, memahami, dan menerjemahkan data menjadi keputusan yang berdampak.', image: 'https://b856188.assetcdn.net/2.0/856188/wp-content/uploads/2023/01/01-18-Telkom-University-Kini-Miliki-Pusat-Unggulan-IPTEKS-1200x600.jpg?lossy=2&strip=1&webp=1', news: createLabNews('DELTA', 'eksplorasi data dan analitik translasional') },
    ],
  },
];

export const partners: Partner[] = [
  {
    name: 'PT Telkom Indonesia (Persero) Tbk',
    shortName: 'Telkom Indonesia',
    logo: '/logos/Telkom.png',
    alt: 'Logo PT Telkom Indonesia',
    category: 'Industri Telekomunikasi & Digital',
    description: 'Mitra utama inisiator Innovillage — kompetisi nasional social project bersama Forum Rektor Indonesia dan Perguruan Tinggi. Telkom AI Connect juga menjadi jembatan kolaborasi kampus-industri untuk akselerasi transformasi digital berbasis AI.',
    source: [
      { label: 'Innovillage 2024', url: 'https://jakarta.telkomuniversity.ac.id/sembilan-tim-telkom-university-jakarta-lolos-ke-innovillage-2024' },
      { label: 'Telkom AI Connect', url: 'https://riibse.center.telkomuniversity.ac.id/telkom-ai-connect-seminar-telkom-strengthens-synergy-between-universities-and-industry-for-digital-competitive-advantage' },
    ],
  },
  {
    name: 'Badan Riset dan Inovasi Nasional',
    shortName: 'BRIN',
    logo: '/logos/Brin copy copy.png',
    alt: 'Logo Badan Riset dan Inovasi Nasional',
    category: 'Lembaga Riset Nasional',
    description: 'Kolaborasi riset dan akuisisi pengetahuan lokal. Enam karya mahasiswa DKV Tel-U Jakarta berhasil diakuisisi BRIN melalui Program Akuisisi Pengetahuan Lokal; BRIN juga berkolaborasi dalam pengembangan teknologi Metaverse dengan Telkom University.',
    source: [
      { label: 'Akuisisi karya DKV oleh BRIN', url: 'https://jakarta.telkomuniversity.ac.id/6-karya-mahasiswa-dkv-telu-jakarta-berhasil-diakuisisi-brin' },
      { label: 'BRIN x Tel-U Metaverse', url: 'https://telkomuniversity.ac.id/en/brin-and-tel-u-collaborate-to-develop-metaverse' },
    ],
  },
  {
    name: 'Kementerian Komunikasi dan Digital',
    shortName: 'Komdigi',
    logo: '/logos/Komdigi copy copy.jpeg',
    alt: 'Logo Kementerian Komunikasi dan Digital Republik Indonesia',
    category: 'Kementerian & Pemerintah',
    description: 'Kemitraan strategis dalam beasiswa S2 Keamanan Siber dan Forensik Digital, pengembangan AI nasional melalui CoE AILO, serta kajian akses digital untuk daerah 3T melalui CoE SHE.',
    source: [
      { label: 'Beasiswa Kemitraan S2 Siber & Forensik', url: 'https://telkomuniversity.ac.id/en/telkom-university-dan-komdigi-resmikan-beasiswa-kemitraan-untuk-mahasiswa-s2-keamanan-siber-dan-forensik-digital' },
      { label: 'CoE AILO x Komdigi', url: 'https://telkomuniversity.ac.id/en/telkom-university-melalui-coe-ailo-jajaki-kerja-sama-strategis-dengan-komdigi-dalam-pengembangan-ai-nasional' },
    ],
  },
  {
    name: 'AirNav Indonesia',
    shortName: 'AirNav',
    logo: '/logos/AirNav copy copy.jpg',
    alt: 'Logo AirNav Indonesia',
    category: 'Industri Penerbangan & Navigasi',
    description: 'Objek studi penelitian dan kerja akademik Telkom University di bidang operasional penerbangan, termasuk analisis pengaruh pergerakan pesawat terhadap operasional AirNav Indonesia.',
    source: [
      { label: 'Karya ilmiah AirNav di Repository Tel-U', url: 'https://repository.telkomuniversity.ac.id/catalogue/2025.html' },
    ],
  },
  {
    name: 'Universiti Malaysia Terengganu',
    shortName: 'UMT',
    logo: '/logos/Logo_Rasmi_UMT copy copy.png',
    alt: 'Logo Universiti Malaysia Terengganu',
    category: 'Mitra Akademik Internasional',
    description: 'Mitra akademik internasional untuk kolaborasi pendidikan, riset, dan pertukaran lintas program dalam ekosistem Telkom University.',
    source: [
      { label: 'Profil kemitraan Tel-U Jakarta', url: 'https://jakarta.telkomuniversity.ac.id/fakta-dan-angka' },
    ],
  },
  {
    name: 'IEEE Joint Chapter MTT/AP Indonesia',
    shortName: 'IEEE MTT/AP',
    logo: '/logos/image copy.png',
    alt: 'Logo IEEE Joint Chapter MTT/AP Indonesia',
    category: 'Organisasi Profesi Internasional',
    description: 'Kolaborasi akademik dalam Studium Generale dan kegiatan keahlian elektromagnetika, antena, dan propagasi gelombang bersama Telkom University Jakarta.',
    source: [
      { label: 'Studium Generale IEEE AP-S', url: 'https://jakarta.telkomuniversity.ac.id/perkuat-kolaborasi-internasional-tel-u-jakarta-gelar-studium-generale-bersama-ieee-ap-s' },
    ],
  },
];
