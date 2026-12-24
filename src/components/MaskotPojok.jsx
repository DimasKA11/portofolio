import { useState } from 'react';
import { kataMaskot } from '../isi.js';
import Maskot from './Maskot.jsx';

// Maskot di pojok kanan bawah. Kata-katanya mengikuti bagian yang sedang dibaca, dan bisa ditutup.
export default function MaskotPojok({ aktif }) {
  const [tampil, setTampil] = useState(true);
  if (!tampil) return null;
  return (
    <aside className="pojok" aria-label="Tips">
      {/* key: balonnya dibuat ulang tiap ganti bagian, supaya animasinya berjalan lagi */}
      <p key={aktif} className={aktif ? 'balon' : 'balon awal'}>
        {kataMaskot[aktif]}
      </p>
      <Maskot />
      <button type="button" aria-label="Hide mascot" onClick={() => setTampil(false)}>
        ×
      </button>
    </aside>
  );
}
