import { useEffect, useState } from 'react';
import { diam } from '../gerak.js';

// Diadaptasi dari komponen "rain" di 21st.dev, tanpa Tailwind, TypeScript, dan suara guntur.
// Bentuk dan warnanya di App.css, gerakannya di animasi.css.

const JEDA_PETIR = 8; // detik, paling cepat

const acak = (min, max) => min + Math.random() * (max - min);

// shortcut: tiap tetes satu elemen, di atas 150 mulai patah-patah di Full HD. Kalau mau lebih deras, pindah ke canvas.
const jumlah = Math.min(150, Math.round(window.innerWidth * 0.35));
// Bentuk tiap tetes diacak sekali saat halaman dibuka
const tetes = Array.from({ length: jumlah }, () => {
  const tebal = acak(1, 2);
  return {
    left: `${acak(0, 100)}%`,
    width: tebal,
    height: tebal * 14,
    opacity: acak(0.2, 0.8),
    animationDuration: `${acak(1, 3)}s`,
    animationDelay: `${acak(-3, 0)}s` // minus = hujan langsung merata sejak awal
  };
});

// Garis patah dari atas ke bawah, dalam kotak 100 x 100
const jalurKilat = () => {
  const ruas = 16;
  let x = acak(5, 95);
  let jalur = `M ${x} 0`;
  for (let i = 1; i <= ruas; i++) {
    x = Math.max(0, Math.min(100, x + acak(-5, 5)));
    jalur += ` L ${x} ${(i * 100) / ruas}`;
  }
  return jalur;
};

// Menunggu beberapa detik, menyambar, lalu mengulang. Satu dari tiga berupa garis kilat, sisanya kilauan.
function Petir() {
  const [petir, setPetir] = useState(null);

  useEffect(() => {
    if (diam) return;
    let timer;
    const sambar = () => {
      setPetir({ id: Date.now(), jalur: Math.random() < 1 / 3 ? jalurKilat() : null });
      timer = setTimeout(sambar, acak(JEDA_PETIR, JEDA_PETIR * 2) * 1000);
    };
    timer = setTimeout(sambar, acak(3, JEDA_PETIR) * 1000);
    return () => clearTimeout(timer);
  }, []);

  if (!petir) return null;
  const selesai = () => setPetir(null);
  return petir.jalur ? (
    <svg key={petir.id} className="kilat" viewBox="0 0 100 100" preserveAspectRatio="none" onAnimationEnd={selesai}>
      <path d={petir.jalur} />
    </svg>
  ) : (
    <div key={petir.id} className="kilau" onAnimationEnd={selesai} />
  );
}

// Hujan dan petir di belakang seluruh halaman
export default function Hujan() {
  return (
    <div className="hujan" aria-hidden="true">
      <Petir />
      <div className="tirai-hujan">
        {tetes.map((gaya, i) => (
          <i key={i} style={gaya} />
        ))}
      </div>
    </div>
  );
}
