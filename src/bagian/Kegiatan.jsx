import Bagian from '../components/Bagian.jsx';
import { kegiatan, proyek } from '../isi.js';

// Proyek dari GitHub, lalu kegiatan kampus dan organisasi seperti daftar file di layar terminal
export default function Kegiatan() {
  return (
    <Bagian id="projects" pemandangan="rak">
      <h2>Projects</h2>
      <ul className="proyek">
        {proyek.map(p => (
          <li key={p.nama}>
            <div className="jendela">
              {p.gambar ? (
                <img src={p.gambar} alt={`${p.nama} screen`} width="960" height="600" loading="lazy" />
              ) : (
                <ol>
                  {p.langkah.map(l => (
                    <li key={l}>
                      <b aria-hidden="true">$</b> {l}
                    </li>
                  ))}
                </ol>
              )}
            </div>
            <h3>
              {p.nama} <span className="kunci">{p.tahun}</span>
            </h3>
            <p>{p.keterangan}</p>
            <p className="kunci">{p.tag.join(' · ')}</p>
            {p.situs && (
              <a href={p.situs} aria-label={`Open ${p.nama}`}>
                Open
              </a>
            )}
            {p.kode && (
              <a href={p.kode} aria-label={`Code of ${p.nama} on GitHub`}>
                Code
              </a>
            )}
          </li>
        ))}
      </ul>
      <h3>Campus and organizations</h3>
      <div className="terminal">
        <p aria-hidden="true">
          <b>$</b> ls campus organizations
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
