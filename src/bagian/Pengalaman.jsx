import Bagian from '../components/Bagian.jsx';
import { pengalaman } from '../isi.js';
import { bulan, bulanIni, labelBulan, labelLama } from '../waktu.js';

// Sumbu waktunya tahun penuh: dari tahun kerja pertama sampai tahun ini
const awal = Math.floor(Math.min(...pengalaman.map(p => bulan(p.mulai))) / 12);
const akhir = Math.floor(bulanIni() / 12);
const TAHUN = Array.from({ length: akhir - awal + 1 }, (_, i) => awal + i);
const persen = jumlahBulan => `${(jumlahBulan / (TAHUN.length * 12)) * 100}%`;

// Riwayat kerja sebagai grafik waktu, seperti layar pemantau server: satu pekerjaan satu batang
export default function Pengalaman() {
  return (
    <Bagian id="experience" pemandangan="menara">
      <h2>Experience</h2>
      <div className="riwayat" style={{ '--tahun': TAHUN.length }}>
        <div className="sumbu" aria-hidden="true">
          <div>
            {TAHUN.map(t => (
              <span key={t}>{t}</span>
            ))}
          </div>
        </div>
        <ol>
          {pengalaman.map(p => (
            <li key={p.posisi}>
              <div>
                <h3>{p.posisi}</h3>
                <p>{p.tempat}</p>
                <p className="kunci">{p.tag.join(' · ')}</p>
              </div>
              <div className="lajur" aria-hidden="true">
                <span
                  className={p.selesai ? 'batang' : 'batang kini'}
                  style={{
                    left: persen(bulan(p.mulai) - awal * 12),
                    width: persen((p.selesai ? bulan(p.selesai) : bulanIni()) - bulan(p.mulai) + 1)
                  }}
                />
              </div>
              <p className="lama">
                <strong>{labelLama(p)}</strong>
                <small>
                  {labelBulan(bulan(p.mulai))} – {p.selesai ? labelBulan(bulan(p.selesai)) : <span className="now">Now</span>}
                </small>
              </p>
            </li>
          ))}
        </ol>
      </div>
    </Bagian>
  );
}
