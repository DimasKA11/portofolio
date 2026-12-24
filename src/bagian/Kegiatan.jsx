import Bagian from '../components/Bagian.jsx';
import { kegiatan } from '../isi.js';

// Proyek kampus dan organisasi, tampil seperti daftar file di layar terminal
export default function Kegiatan() {
  return (
    <Bagian pemandangan="rak">
      <h2>Projects and organizations</h2>
      <div className="terminal">
        <p aria-hidden="true">
          <b>$</b> ls projects organizations
        </p>
        <ul>
          {kegiatan.map(k => (
            <li key={k.nama}>
              <img className="ubin" src={k.logo} alt="" width="40" height="40" />
              <strong>{k.nama}</strong>
              <span>{k.keterangan}</span>
            </li>
          ))}
        </ul>
        <p aria-hidden="true">
          <b>$</b> <i className="kursor" />
        </p>
      </div>
    </Bagian>
  );
}
