import Bagian from '../components/Bagian.jsx';
import { keahlian } from '../isi.js';

// Alat dan teknologi yang dikuasai, disusun seperti sarang lebah.
// Namanya sudah tertulis, jadi alt logo dikosongkan.
export default function Keahlian() {
  return (
    <Bagian id="skills" pemandangan="kabel">
      <h2>Skills</h2>
      <ul className="sarang">
        {keahlian.map(k => (
          <li key={k.nama}>
            <img src={k.logo} alt="" width="44" height="44" />
            <strong>{k.nama}</strong>
            <small>{k.keterangan}</small>
          </li>
        ))}
      </ul>
    </Bagian>
  );
}
