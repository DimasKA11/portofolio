import Bagian from '../components/Bagian.jsx';
import DiagramJaringan from '../components/DiagramJaringan.jsx';
import { profil } from '../isi.js';

// Bagian pertama yang dilihat pengunjung: foto, nama, posisi, tombol kontak, dan diagram jaringan.
// Teksnya dari `profil` di isi.js.
export default function Hero() {
  return (
    <Bagian pemandangan="awan" className="hero">
      <div>
        {profil.foto && (
          <div className="potret">
            <img src={profil.foto} alt={`Portrait of ${profil.nama}`} />
          </div>
        )}
        <h1>{profil.nama}</h1>
        <p className="role">{profil.posisi}</p>
        <p>{profil.ringkasan}</p>
        <div className="actions">
          <a className="btn main" href={`mailto:${profil.email}`}>
            Email me
          </a>
          <a className="btn" href={`https://www.${profil.linkedin}`}>
            View LinkedIn
          </a>
        </div>
      </div>

      <DiagramJaringan />
    </Bagian>
  );
}
