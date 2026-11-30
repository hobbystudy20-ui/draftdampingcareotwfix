import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { X } from 'lucide-react';

const announcementSessionKey = 'dampingcare-announcement-2026-11-30';
const announcementImage = '/Poster_Instagram_Dampingcare_Sharing_Circle.webp';

export function AnnouncementModal() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (sessionStorage.getItem(announcementSessionKey)) return;
    sessionStorage.setItem(announcementSessionKey, '1');
    setOpen(true);
  }, []);

  useEffect(() => {
    if (!open) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [open]);

  if (!open) return null;

  return createPortal(
    <div
      className="announcement-backdrop fixed inset-0 z-[70] flex items-center justify-center bg-slate-950/70 p-4 backdrop-blur-sm"
      onMouseDown={(event) => event.target === event.currentTarget && setOpen(false)}
      role="dialog"
      aria-modal="true"
      aria-label="Pengumuman Dampingcare"
    >
      <div className="announcement-card relative flex max-h-[85vh] max-w-full items-center justify-center">
        <img
          className="max-h-[85vh] max-w-[calc(100vw-32px)] rounded-2xl object-contain shadow-2xl"
          src={announcementImage}
          alt="Pengumuman libur operasional Dampingcare"
        />
        <button
          type="button"
          className="absolute right-3 top-3 inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/95 text-slate-800 shadow-lg transition hover:scale-105 hover:bg-white focus:outline-none focus:ring-2 focus:ring-white"
          onClick={() => setOpen(false)}
          aria-label="Tutup pengumuman"
        >
          <X size={22} />
        </button>
      </div>
    </div>,
    document.body,
  );
}
