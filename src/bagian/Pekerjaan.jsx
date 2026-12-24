import Bagian from '../components/Bagian.jsx';
import { pekerjaan } from '../isi.js';

// Satu cerita pekerjaan, ditulis seperti tiket helpdesk
function Tiket({ masalah, tindakan, hasil }) {
  return (
    <dl className="tiket">
      <dt>Problem</dt>
      <dd>{masalah}</dd>
      <dt>Action</dt>
      <dd>{tindakan}</dd>
      <dt>Result</dt>
      <dd>{hasil}</dd>
    </dl>
  );
}

// Satu server di dalam rak. Penjelasannya keluar seperti laci saat diklik.
// id dipakai link dari diagram di hero, warna menentukan garis di laci.
function Unit({ id, warna, logo, judul, tag, tempat, poin, tiket, foto }) {
  return (
    <details className={`unit ${warna}`} id={id}>
      <summary>
        <span className="lampu" aria-hidden="true" />
        <img className="ubin" src={logo} alt="" width="56" height="56" />
        <h3>{judul}</h3>
        <span className="kunci">{tag.join(' · ')}</span>
        <span className="ventilasi" aria-hidden="true" />
        <span className="buka">Details</span>
      </summary>
      <div className="laci">
        <p className="tempat">{tempat}</p>
        {foto && <img className="foto" src={foto.file} alt={foto.keterangan} loading="lazy" />}
        <ul className="dots">
          {poin.map(teks => (
            <li key={teks}>{teks}</li>
          ))}
        </ul>
        {tiket.map(t => (
          <Tiket key={t.masalah} {...t} />
        ))}
      </div>
    </details>
  );
}

// Bidang pekerjaan sebagai rak server
export default function Pekerjaan() {
  return (
    <Bagian id="work" pemandangan="gudang">
      <h2>What I have worked on</h2>
      <div className="rak">
        {pekerjaan.map(p => (
          <Unit key={p.id} {...p} />
        ))}
      </div>
    </Bagian>
  );
}
