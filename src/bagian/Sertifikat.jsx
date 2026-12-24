import Bagian from '../components/Bagian.jsx';
import { sertifikat } from '../isi.js';
import { bulan, labelBulan } from '../waktu.js';

// Gambar pengganti selama foto sertifikat belum diisi
const TanpaFoto = () => (
  <div className="cert-foto" aria-hidden="true">
    <svg viewBox="0 0 64 48">
      <path d="M36 38H6V6H58V38H54M14 15H40M14 23H30" />
      <circle cx="45" cy="30" r="6" />
      <path d="M41 35V45L45 42L49 45V35" />
    </svg>
  </div>
);

// Satu kartu sertifikat. Fotonya bisa diklik untuk melihat ukuran penuh.
function Kartu({ nama, penerbit, tanggal, foto, tautan }) {
  return (
    <li>
      {foto ? (
        <a className="cert-foto" href={foto} target="_blank" rel="noreferrer">
          <img src={foto} alt={`${nama} certificate, open full size`} loading="lazy" decoding="async" />
        </a>
      ) : (
        <TanpaFoto />
      )}
      <h3>{nama}</h3>
      <p>
        {penerbit}
        {tanggal && `, ${labelBulan(bulan(tanggal))}`}
      </p>
      {tautan && (
        <a href={tautan} target="_blank" rel="noreferrer" aria-label={`Verify ${nama}`}>
          Verify certificate
        </a>
      )}
    </li>
  );
}

const daftar = isi => isi.map(s => <Kartu key={s.nama} {...s} />);

// Enam sertifikat pertama dari isi.js, yang pertama paling besar. Sisanya terbuka setelah tombolnya diklik.
export default function Sertifikat() {
  return (
    <Bagian id="certificates" pemandangan="antena">
      <h2>Certificates</h2>
      <ul className="certs utama">{daftar(sertifikat.slice(0, 6))}</ul>
      {sertifikat.length > 6 && (
        <details className="certs-lain">
          <summary className="btn">Show all {sertifikat.length} certificates</summary>
          <ul className="certs">{daftar(sertifikat.slice(6))}</ul>
        </details>
      )}
    </Bagian>
  );
}
