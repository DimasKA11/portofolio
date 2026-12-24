// Pemandangan di belakang halaman, menyambung dari awan di atas sampai ruang server di bawah.
// Tiap bagian punya lantai sendiri. Deretan perangkatnya naik ke bagian sebelumnya, jadi pergantiannya tanpa garis potong.
// Lapisan yang jauh bergerak lebih lambat saat di-scroll (parallax, lihat animasi.css).
// Digambar sendiri dengan SVG, warnanya di App.css bagian "Latar".

// ===== Perangkat =====
// Semuanya berdiri di titik 0,0. Kakinya digambar sampai y=60 supaya tidak melayang di lantai yang miring.

const Rak = ({ slot = 7 }) => (
  <>
    <rect x="-34" y={-slot * 22 - 8} width="68" height={slot * 22 + 68} rx="4" />
    {Array.from({ length: slot }, (_, i) => (
      <g key={i} transform={`translate(0 ${-slot * 22 + i * 22})`}>
        <rect className="celah" x="-26" width="52" height="14" rx="2" />
        <circle className={`led kedip${i % 3}`} cx="18" cy="7" r="3" />
        {i % 2 === 0 && <circle className="led" cx="8" cy="7" r="3" />}
      </g>
    ))}
  </>
);
const RakTinggi = () => <Rak slot={11} />;
const Menara = () => (
  <>
    <path className="garis" d="M-26 60L-5-190M26 60L5-190M-24 30L18-40L-14-90L10-140M24 30L-18-40L14-90L-10-140M0-190V-235" />
    <path className="garis" d="M-16-222q-14-14 0-28M16-222q14-14 0-28M-28-212q-24-24 0-48M28-212q24-24 0-48" />
    <circle className="led" cx="0" cy="-238" r="6" />
  </>
);
const Parabola = () => (
  <>
    <path d="M-26 60L-8-40H8L26 60Z" />
    <path d="M-62-104A66 66 0 0 0 36-22Z" />
    <path className="garis" d="M-13-63L30-106" />
    <circle className="led" cx="32" cy="-108" r="6" />
  </>
);
const Gedung = () => (
  <>
    <rect x="-95" y="-110" width="190" height="170" rx="4" />
    <path d="M-70-110V-128H-30V-110ZM10-110V-134H26V-110ZM42-110V-134H58V-110Z" />
    {[0, 1, 2].map(i => (
      <g key={i}>
        <rect className="celah" x="-78" y={-92 + i * 30} width="112" height="14" rx="2" />
        <circle className="led" cx="56" cy={-85 + i * 30} r="4" />
        <circle className="led" cx="74" cy={-85 + i * 30} r="4" />
      </g>
    ))}
  </>
);
const Switch = () => (
  <>
    <rect x="-62" y="-34" width="124" height="94" rx="5" />
    {[0, 1, 2, 3, 4, 5].map(i => (
      <rect key={i} className="celah" x={-52 + i * 15} y="-24" width="10" height="12" rx="1.5" />
    ))}
    <circle className="led" cx="50" cy="-18" r="3.5" />
  </>
);
const Router = () => (
  <>
    <rect x="-48" y="-28" width="96" height="88" rx="6" />
    <path className="garis" d="M-34-28L-46-92M34-28L46-92M0-28V-98" />
    <circle className="led" cx="-24" cy="-14" r="3.5" />
    <circle className="led" cx="-10" cy="-14" r="3.5" />
  </>
);
const Awan = () => (
  <g className="awan">
    <ellipse cx="0" cy="0" rx="120" ry="26" />
    <circle cx="-42" cy="-18" r="34" />
    <circle cx="8" cy="-34" r="46" />
    <circle cx="56" cy="-14" r="30" />
  </g>
);

// Deretan perangkat dengan jarak dan ukuran yang sedikit berbeda-beda: [Perangkat, x, ukuran]
const deret = (Perangkat, dari, sampai, jarak, ukuran) =>
  Array.from({ length: Math.ceil((sampai - dari) / jarak) }, (_, i) => [
    Perangkat,
    dari + i * jarak + ((i * 37) % 23),
    ukuran * (0.8 + ((i * 53) % 40) / 100)
  ]);

// ===== Lantai bertingkat =====
// jenis: jauh, sedang, dekat, depan. Menentukan warna dan kecepatannya.
// y = tinggi garisnya (0 atas, 500 bawah), naik = tinggi tingkatnya, geser = susunan tingkatnya.
// Bentuknya datar dengan sudut 45 derajat, seperti jalur di papan sirkuit.
// Digambar sampai y=1000 supaya bawahnya tidak kosong saat lapisannya bergeser.
const LEBAR = 160;
function Tingkat({ jenis, y, naik, geser, perangkat = [] }) {
  const tinggi = i => Math.round(y - naik * Math.sin(i * 1.9 + geser));
  const garis = x => {
    const i = Math.floor(x / LEBAR);
    const miring = Math.min(1, (x - i * LEBAR) / naik);
    return Math.round(tinggi(i - 1) + (tinggi(i) - tinggi(i - 1)) * miring);
  };
  const tepi = Array.from({ length: 12 }, (_, i) => i - 1)
    .map(i => `L${i * LEBAR} ${tinggi(i - 1)}L${i * LEBAR + naik} ${tinggi(i)}`)
    .join('')
    .replace('L', 'M');
  return (
    <svg className={`tingkat ${jenis}`} viewBox="0 0 1440 500" preserveAspectRatio="xMidYMax slice">
      {perangkat.map(([Perangkat, x, ukuran]) => (
        <g key={x} transform={`translate(${x} ${garis(x)}) scale(${ukuran})`}>
          <Perangkat />
        </g>
      ))}
      <path d={`${tepi}V1000H-${LEBAR}Z`} />
      <path className="tepi" d={tepi} />
    </svg>
  );
}

const PEMANDANGAN = {
  // Internet: bola dunia, satelit, dan awan
  awan: (
    <svg className="langit" viewBox="0 0 1440 900" preserveAspectRatio="xMidYMin slice">
      <g className="bola">
        <circle cx="720" cy="250" r="150" />
        <path d="M570 250H870M592 172H848M592 328H848M720 100V400" />
        <ellipse cx="720" cy="250" rx="62" ry="150" />
        <ellipse cx="720" cy="250" rx="115" ry="150" />
      </g>
      <g className="awan-jauh">
        <g transform="translate(180 190) scale(0.8)">
          <Awan />
        </g>
        <g transform="translate(1010 330) scale(0.7)">
          <Awan />
        </g>
      </g>
      <g className="awan-dekat">
        <g transform="translate(1290 170) scale(1.1)">
          <Awan />
        </g>
        <g transform="translate(470 440) scale(0.9)">
          <Awan />
        </g>
      </g>
      <g className="satelit">
        <g transform="translate(440 150) rotate(-18)">
          <path d="M-14-10H14V10H-14ZM-62-9H-22V9H-62ZM22-9H62V9H22Z" />
          <path className="garis" d="M-22 0H22M0 10V20M-9 26Q0 14 9 26" />
        </g>
      </g>
    </svg>
  ),
  menara: (
    <>
      <Tingkat jenis="jauh" y={260} naik={40} geser={0.4} perangkat={deret(Gedung, 60, 1440, 330, 0.5)} />
      <Tingkat jenis="sedang" y={320} naik={30} geser={2.6} perangkat={deret(Menara, 40, 1440, 260, 0.55)} />
      <Tingkat
        jenis="dekat"
        y={400}
        naik={24}
        geser={4.4}
        perangkat={[...deret(Menara, 70, 360, 190, 0.95), ...deret(Parabola, 1040, 1440, 170, 0.8)]}
      />
      <Tingkat jenis="depan" y={460} naik={14} geser={1} />
    </>
  ),
  gudang: (
    <>
      <Tingkat jenis="jauh" y={260} naik={36} geser={3.2} perangkat={deret(Rak, 0, 1440, 105, 0.6)} />
      <Tingkat jenis="sedang" y={330} naik={28} geser={5.1} perangkat={deret(Gedung, 90, 1440, 300, 0.75)} />
      <Tingkat jenis="dekat" y={405} naik={22} geser={0.9} perangkat={[...deret(Rak, 40, 420, 92, 0.95), ...deret(Rak, 1040, 1460, 92, 0.95)]} />
      <Tingkat jenis="depan" y={462} naik={12} geser={2.3} perangkat={deret(Switch, 120, 1440, 420, 0.6)} />
    </>
  ),
  kampus: (
    <>
      <Tingkat jenis="jauh" y={250} naik={40} geser={1.5} perangkat={deret(Menara, 100, 1440, 370, 0.4)} />
      <Tingkat jenis="sedang" y={330} naik={28} geser={3.9} perangkat={deret(Gedung, 30, 1460, 235, 0.65)} />
      <Tingkat jenis="dekat" y={405} naik={22} geser={5.6} perangkat={deret(Router, 60, 1460, 210, 0.8)} />
      <Tingkat jenis="depan" y={462} naik={12} geser={0.2} />
    </>
  ),
  rak: (
    <>
      <Tingkat jenis="jauh" y={250} naik={30} geser={2.2} perangkat={deret(RakTinggi, 0, 1460, 78, 0.5)} />
      <Tingkat jenis="sedang" y={330} naik={24} geser={4.8} perangkat={deret(Rak, 20, 1460, 88, 0.8)} />
      <Tingkat
        jenis="dekat"
        y={410}
        naik={18}
        geser={0.6}
        perangkat={[...deret(RakTinggi, 20, 400, 96, 1), ...deret(RakTinggi, 1060, 1460, 96, 1)]}
      />
      <Tingkat jenis="depan" y={464} naik={10} geser={3.4} />
    </>
  ),
  kabel: (
    <>
      <Tingkat jenis="jauh" y={260} naik={40} geser={5.4} perangkat={deret(Parabola, 80, 1440, 290, 0.55)} />
      <Tingkat jenis="sedang" y={325} naik={28} geser={1.2} perangkat={deret(Router, 40, 1460, 175, 0.75)} />
      <Tingkat jenis="dekat" y={405} naik={20} geser={3} perangkat={deret(Switch, 60, 1460, 180, 0.95)} />
      <Tingkat jenis="depan" y={462} naik={12} geser={4.7} />
    </>
  ),
  antena: (
    <>
      <Tingkat jenis="jauh" y={250} naik={42} geser={4.1} perangkat={deret(Gedung, 120, 1440, 290, 0.55)} />
      <Tingkat jenis="sedang" y={325} naik={30} geser={0.1} perangkat={deret(Parabola, 70, 1460, 210, 0.65)} />
      <Tingkat
        jenis="dekat"
        y={405}
        naik={22}
        geser={2.1}
        perangkat={[...deret(Parabola, 80, 380, 180, 1), ...deret(Menara, 1090, 1440, 190, 0.85)]}
      />
      <Tingkat jenis="depan" y={462} naik={12} geser={5.9} />
    </>
  ),
  // Penutup: ruang server yang gelap, lampunya berkedip
  ruang: (
    <>
      <Tingkat jenis="jauh" y={260} naik={30} geser={0.9} perangkat={deret(Rak, 0, 1460, 90, 0.6)} />
      <Tingkat jenis="sedang" y={330} naik={24} geser={3.6} perangkat={deret(RakTinggi, 20, 1460, 104, 0.65)} />
      <Tingkat jenis="dekat" y={410} naik={18} geser={5.2} perangkat={deret(Rak, 40, 1460, 120, 0.9)} />
      <Tingkat jenis="depan" y={470} naik={8} geser={2} />
      <svg className="lorong" viewBox="0 0 1440 300" preserveAspectRatio="xMidYMax slice">
        {Array.from({ length: 17 }, (_, i) => (
          <g key={i} transform={`translate(${i * 90} 262)`}>
            <Rak slot={[9, 8, 9, 10][i % 4]} />
          </g>
        ))}
      </svg>
    </>
  )
};

export default function Latar({ pemandangan }) {
  return (
    <div className={`latar ${pemandangan}`} aria-hidden="true">
      {PEMANDANGAN[pemandangan]}
      <div className="lantai" />
    </div>
  );
}
