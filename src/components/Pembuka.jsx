import { profil } from '../isi.js';

// [jenis, teks, detik mulainya]
const BARIS = [
  ['perintah', 'whoami', 0.2],
  ['jawaban', profil.nama, 0.7],
  ['perintah', 'cat role.txt', 1],
  ['jawaban', profil.posisi, 1.5],
  ['perintah', './check-network.sh', 1.8],
  ['jawaban', 'router ok, switch ok, server ok', 2.3],
  ['perintah', 'open portfolio', 2.9]
];

// Layar pembuka: terminal mengetik sendiri, lalu layar terangkat.
// Lama totalnya --pembuka di animasi.css.
export default function Pembuka() {
  return (
    <div className="pembuka" aria-hidden="true">
      <div>
        {BARIS.map(([jenis, teks, mulai]) => (
          <p key={teks} className={jenis} style={{ '--mulai': `${mulai}s` }}>
            {teks}
          </p>
        ))}
      </div>
    </div>
  );
}
