// Gambar di hero: rak server dengan kamera CCTV, access point, PC, dan printer yang tersambung kabel ke switch.
// Digambar dengan SVG 440 x 390, segaya maskot: garis tepi gelap dan warna polos.
// Tiap perangkat menuju raknya di bagian Pekerjaan, jadi href harus sama dengan id di isi.js.

const GELAP = '#111823';
const BAJA = '#2c323c';
const TERANG = '#e7e8e9';
const BIRU = '#3d9bff';

// Jalur kabel dari switch, dipakai untuk kabel dan paket data yang berjalan di atasnya
const KABEL = [
  ['biru', 'M158 118V132H118V112H92'],
  ['hijau', 'M282 118V132H322V92H346'],
  ['cokelat', 'M264 118V138H326V262H338']
];

// Papan nama perangkat
const Label = ({ x, y, lebar, children }) => (
  <g className="papan">
    <rect x={x - lebar / 2} y={y - 13} width={lebar} height="26" rx="6" />
    <text x={x} y={y + 5}>
      {children}
    </text>
  </g>
);

const Server = ({ y }) => (
  <g transform={`translate(144 ${y})`}>
    <rect width="152" height="32" rx="4" fill={BAJA} />
    <path d="M10 9H68M10 16H68M10 23H68" stroke="#70747b" strokeWidth="3" />
    <path d="M78 7H92V25H78ZM97 7H111V25H97Z" fill={GELAP} strokeWidth="1.5" stroke="#70747b" />
    <circle className="lampu-rak" cx="124" cy="16" r="3.5" />
    <circle className="lampu-rak pelan" cx="137" cy="16" r="3.5" />
  </g>
);

export default function DiagramJaringan() {
  return (
    <figure className="topo">
      <svg
        viewBox="0 0 440 390"
        role="group"
        aria-label="Server rack connected to a CCTV camera, an access point, a PC, and a printer"
        stroke={GELAP}
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        {/* Lemari rak */}
        <path d="M140 372V384M300 372V384" strokeWidth="12" />
        <rect x="124" y="66" width="192" height="308" rx="8" fill={GELAP} />
        <path d="M130 76V364" stroke="#70747b" strokeWidth="3" />
        <rect x="138" y="80" width="164" height="282" rx="3" fill="#1c232e" stroke="none" />

        {/* Router di atas rak */}
        <path d="M184 42L174 10M256 42L266 10" strokeWidth="6" />
        <rect x="166" y="38" width="108" height="28" rx="6" fill="#fff" />
        <path d="M168 58H272V60Q272 65 267 65H173Q168 65 168 60Z" fill="#b8babd" stroke="none" />
        <g className="lampu-rak" stroke="none">
          <circle cx="182" cy="50" r="3.5" />
          <circle cx="194" cy="50" r="3.5" />
          <circle className="pelan" cx="206" cy="50" r="3.5" />
        </g>
        <path d="M242 52v.1M236 47a9 9 0 0 1 12 0M231 42.500a16 16 0 0 1 22 0" fill="none" stroke={BIRU} transform="translate(0 2)" />

        {/* Switch */}
        <rect x="144" y="88" width="152" height="36" rx="4" fill={TERANG} />
        {[0, 1, 2, 3, 4, 5, 6, 7].map(i => (
          <rect key={i} x={150.5 + i * 17.7} y="106" width="12" height="12" rx="1.5" fill={GELAP} stroke="none" />
        ))}
        <g className="lampu-rak" stroke="none">
          {[0, 1, 2, 3, 4, 5, 6, 7].map(i => (
            <circle key={i} className={i % 3 ? '' : 'pelan'} cx={156.5 + i * 17.7} cy="98" r="2.5" />
          ))}
        </g>

        {/* Server */}
        <a href="#server">
          <Server y={146} />
          <Server y={184} />
          <Server y={222} />
          <path d="M112 200H144" strokeWidth="3" strokeDasharray="1 7" />
          <Label x={66} y={200} lebar={76}>
            Server
          </Label>
        </a>

        {/* Perekam CCTV dan kameranya */}
        <a href="#cctv">
          <rect x="144" y="260" width="152" height="56" rx="4" fill={BAJA} />
          <g strokeWidth="2">
            <path d="M152 267H186V287H152ZM190 267H224V287H190ZM152 291H186V309H152ZM190 291H224V309H190Z" fill="#8fc4ff" />
            <path d="M152 287L166 274L186 287ZM190 281H224V287H190ZM152 303H170V309H152ZM200 309V297H214V309Z" fill="#1f62b5" stroke="none" />
          </g>
          <circle className="rekam" cx="242" cy="277" r="5" stroke="none" />
          <path d="M256 277H284M238 292H284M238 302H268" stroke="#70747b" />
          <path d="M96 128V112H112" fill="none" strokeWidth="8" />
          <path d="M116 98V126" strokeWidth="8" />
          <g transform="rotate(-12 66 106)">
            <rect x="34" y="92" width="72" height="30" rx="6" fill="#fff" />
            <path d="M36 112H104V117Q104 121 100 121H40Q36 121 36 117Z" fill="#b8babd" stroke="none" />
            <path d="M24 86H100L108 96H24Z" fill={BIRU} />
            <rect x="22" y="94" width="18" height="26" rx="4" fill={GELAP} />
            <circle cx="29" cy="107" r="5" fill="#8fc4ff" stroke="none" />
          </g>
          <Label x={60} y={156} lebar={108}>
            CCTV & NVR
          </Label>
        </a>

        {/* Panel berlubang di dasar rak */}
        <rect x="144" y="322" width="152" height="34" rx="4" fill={BAJA} />
        <path d="M156 332H284M156 339H284M156 346H284" stroke={GELAP} strokeDasharray="1 8" strokeWidth="4" />

        {/* Access point */}
        <a href="#network">
          <path d="M366 68a20 20 0 0 1 28 0M354 54a38 38 0 0 1 52 0M342 40a56 56 0 0 1 76 0" fill="none" stroke="#fff" strokeWidth="5" />
          <path d="M344 92Q344 78 362 78H398Q416 78 416 92Q416 102 402 102H358Q344 102 344 92Z" fill="#fff" />
          <path d="M346 93H414Q413 100 402 100H358Q347 100 346 93Z" fill="#b8babd" stroke="none" />
          <circle className="lampu-rak" cx="380" cy="87" r="3.5" stroke="none" />
          <Label x={385} y={126} lebar={106}>
            Access point
          </Label>
        </a>

        {/* Meja dengan PC dan printer */}
        <a href="#devices">
          <path d="M378 296V310M362 312H394" strokeWidth="8" />
          <rect x="336" y="232" width="88" height="62" rx="5" fill="#fff" />
          <rect x="343" y="239" width="74" height="48" rx="2" fill={GELAP} stroke="none" />
          <path d="M351 249L357 254L351 259" fill="none" stroke={BIRU} />
          <path d="M363 259H374M351 269H396M351 278H382" stroke="#3ddbc4" />
          <path d="M330 316H432V324H330Z" fill={BIRU} />
          <path d="M338 326V384M424 326V384" strokeWidth="6" />
          <path d="M360 340H402V352H360Z" fill="#fff" />
          <rect x="350" y="350" width="62" height="32" rx="5" fill={TERANG} />
          <path d="M360 366H402V378H360Z" fill="#fff" strokeWidth="2" />
          <circle className="lampu-rak" cx="404" cy="358" r="2.5" stroke="none" />
          <Label x={385} y={210} lebar={106}>
            PC & printer
          </Label>
        </a>

        {/* Kotak perkakas */}
        <path d="M52 322V312Q52 306 58 306H84Q90 306 90 312V322" fill="none" strokeWidth="6" />
        <rect x="26" y="322" width="90" height="62" rx="6" fill={BIRU} />
        <path d="M28 362H114V378Q114 382 110 382H32Q28 382 28 378Z" fill="#1f62b5" stroke="none" />
        <path d="M26 342H116" />
        <rect x="62" y="334" width="18" height="16" rx="2" fill="#fff" />

        {/* Kabel dan paket data */}
        {KABEL.map(([warna, jalur]) => (
          <g key={warna} className={warna} fill="none" aria-hidden="true">
            <path d={jalur} strokeWidth="8" />
            <path className="cable" d={jalur} />
            <path className="packet" pathLength="100" d={jalur} />
          </g>
        ))}
      </svg>
      <figcaption>Click a device to see the related work.</figcaption>
    </figure>
  );
}
