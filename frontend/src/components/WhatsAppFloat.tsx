import { WhatsAppIcon } from '@/components/WhatsAppIcon';

export function WhatsAppFloat() {
  return (
    <a href="https://wa.me/6281293047571" target="_blank" rel="noreferrer" className="wa-float">
      <WhatsAppIcon size={24} />
      <span className="wa-float-label">Hubungi kami</span>
    </a>
  );
}
