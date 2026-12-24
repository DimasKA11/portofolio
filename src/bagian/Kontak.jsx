import Bagian from '../components/Bagian.jsx';
import { profil } from '../isi.js';

const { nama, posisi, email, instagram, linkedin, lokasi } = profil;
const TAUTAN = [
  { nama: 'Email', tombol: 'Email me', teks: email, logo: '/logos/email.svg', url: `mailto:${email}` },
  // Simple Icons tidak punya logo LinkedIn, jadi memakai ikon kartu nama
  { nama: 'LinkedIn', teks: linkedin, logo: '/logos/person.svg', url: `https://www.${linkedin}` },
  instagram && {
    nama: 'Instagram',
    teks: `@${instagram}`,
    logo: '/logos/instagram.svg',
    url: `https://www.instagram.com/${instagram}`
  }
].filter(Boolean);

// Penutup halaman seperti kartu nama: identitas dan tombol, lalu detailnya. Nomor HP sengaja tidak ditampilkan.
export default function Kontak() {
  return (
    <Bagian sebagai="footer" id="contact" pemandangan="ruang">
      <h2>Contact</h2>
      <div className="kontak">
        <div>
          <h3>{nama}</h3>
          <p>{posisi}</p>
          <ul className="actions">
            {TAUTAN.map(t => (
              <li key={t.nama}>
                <a className="btn" href={t.url}>
                  <img src={t.logo} alt="" width="22" height="22" />
                  {t.tombol ?? t.nama}
                </a>
              </li>
            ))}
          </ul>
        </div>
        <dl>
          {TAUTAN.map(t => (
            <div key={t.nama}>
              <dt>{t.nama}</dt>
              <dd>
                <a href={t.url}>{t.teks}</a>
              </dd>
            </div>
          ))}
          <div>
            <dt>Location</dt>
            <dd>{lokasi}</dd>
          </div>
        </dl>
      </div>
    </Bagian>
  );
}
