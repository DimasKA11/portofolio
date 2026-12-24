import Bagian from '../components/Bagian.jsx';
import { pendidikan } from '../isi.js';

// Riwayat pendidikan: tahunnya besar, tanpa kartu
export default function Pendidikan() {
  return (
    <Bagian id="education" pemandangan="kampus">
      <h2>Education</h2>
      <ol className="sekolah">
        {pendidikan.map(p => (
          <li key={p.posisi}>
            <p className="tahun">
              {p.mulai.slice(0, 4)}
              <span aria-hidden="true" />
              {p.selesai ? p.selesai.slice(0, 4) : 'Now'}
            </p>
            <div>
              <h3>{p.posisi}</h3>
              <p>{p.tempat}</p>
              {p.tag.length > 0 && <p className="kunci">{p.tag.join(' · ')}</p>}
            </div>
          </li>
        ))}
      </ol>
    </Bagian>
  );
}
