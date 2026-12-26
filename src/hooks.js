import { useEffect, useState } from 'react';
import { diam } from './gerak.js';

// Scroll yang halus. Tanpa ini roda mouse melompat 100px sekaligus di perangkat yang animasinya dimatikan,
// dan parallax-nya ikut patah-patah. Layar sentuh, keyboard, dan scrollbar tetap memakai gerakan bawaan browser.
export const useScrollHalus = () => {
  useEffect(() => {
    if (diam) return;
    let frame = 0;
    let tujuan = 0;
    const ke = y => window.scrollTo({ top: y, behavior: 'instant' });
    const berhenti = () => {
      cancelAnimationFrame(frame);
      frame = 0;
    };
    // posisi(ms sejak frame sebelumnya) mengembalikan posisi berikutnya. Selesai saat sampai di tujuan.
    const jalan = posisi => {
      berhenti();
      let sebelum = performance.now();
      const langkah = kini => {
        const y = posisi(Math.max(0, kini - sebelum));
        sebelum = kini;
        ke(y);
        frame = y === tujuan ? 0 : requestAnimationFrame(langkah);
      };
      frame = requestAnimationFrame(langkah);
    };
    const batasi = y => Math.max(0, Math.min(y, document.documentElement.scrollHeight - window.innerHeight));

    let meluncur = false;
    const roda = event => {
      // ctrl + roda = zoom, deltaY 0 = geser ke samping
      if (event.ctrlKey || event.defaultPrevented || !event.deltaY) return;
      event.preventDefault();
      const satuan = [1, 40, window.innerHeight][event.deltaMode]; // px, baris, atau halaman
      const lanjut = frame && !meluncur;
      tujuan = batasi((lanjut ? tujuan : window.scrollY) + event.deltaY * satuan);
      if (lanjut) return;
      meluncur = false;
      let y = window.scrollY;
      jalan(ms => {
        y += (tujuan - y) * (1 - Math.exp(-ms / 110));
        if (Math.abs(tujuan - y) < 0.5) y = tujuan;
        return y;
      });
    };

    // Klik link #bagian: meluncur melewati pemandangan sampai ke bagiannya
    const klik = event => {
      const link = event.target.closest('a[href^="#"]');
      if (!link || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      const href = link.getAttribute('href'); // link di dalam SVG tidak punya .hash
      const awal = window.scrollY;
      window.location.hash = href; // browser langsung melompat, jadi dikembalikan dulu ke posisi awal
      ke(awal);
      // Ke bagiannya, bukan ke kartunya: posisi kartu masih bergeser oleh parallax
      const bagian = document.querySelector(href === '#' ? 'html' : href).closest('.bagian, html');
      tujuan = batasi(Math.round(bagian.getBoundingClientRect().top + awal));
      meluncur = true;
      let waktu = 0;
      jalan(ms => {
        waktu = Math.min(1, waktu + ms / 1200);
        return waktu === 1 ? tujuan : awal + (tujuan - awal) * (0.5 - Math.cos(waktu * Math.PI) / 2);
      });
    };

    window.addEventListener('wheel', roda, { passive: false });
    document.addEventListener('click', klik);
    // Pengunjung selalu bisa menghentikannya
    const henti = ['pointerdown', 'touchstart', 'keydown'];
    henti.forEach(nama => window.addEventListener(nama, berhenti, { passive: true }));
    return () => {
      berhenti();
      window.removeEventListener('wheel', roda);
      document.removeEventListener('click', klik);
      henti.forEach(nama => window.removeEventListener(nama, berhenti));
    };
  }, []);
};

// Menandai elemen dengan .muncul saat pertama kali terlihat. --urutan = urutan dalam rombongan yang sama.
export const useMuncul = () => {
  useEffect(() => {
    const pengamat = new IntersectionObserver(
      daftar => {
        daftar
          .filter(e => e.isIntersecting)
          .forEach(({ target }, i) => {
            target.style.setProperty('--urutan', i);
            target.classList.add('muncul');
            pengamat.unobserve(target);
          });
      },
      { threshold: 0.1 }
    );
    document.querySelectorAll('.riwayat li, .unit, .sekolah li, .sarang li, .proyek > li, .terminal li, .certs li, .kontak li').forEach(el => pengamat.observe(el));
    return () => pengamat.disconnect();
  }, []);
};

// Mengembalikan href menu yang aktif = bagian terakhir yang sudah melewati tengah layar.
// Di ujung halaman: menu yang baru diklik kalau bagiannya terlihat, selain itu menu terakhir.
export const useMenuAktif = menu => {
  const [aktif, setAktif] = useState('');
  useEffect(() => {
    const perbarui = () => {
      const top = href => document.querySelector(href).getBoundingClientRect().top;
      const diUjung = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;
      const terpilih = diUjung
        ? (menu.find(({ href }) => href === window.location.hash && top(href) >= 0) ?? menu.at(-1))
        : menu.findLast(({ href }) => top(href) <= window.innerHeight / 2);
      setAktif(terpilih?.href ?? '');
    };
    perbarui();
    window.addEventListener('scroll', perbarui, { passive: true });
    window.addEventListener('resize', perbarui);
    window.addEventListener('hashchange', perbarui);
    return () => {
      window.removeEventListener('scroll', perbarui);
      window.removeEventListener('resize', perbarui);
      window.removeEventListener('hashchange', perbarui);
    };
  }, [menu]);
  return aktif;
};
