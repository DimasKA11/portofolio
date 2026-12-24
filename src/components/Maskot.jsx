// Maskot bergaya anime, setengah badan: teknisi berjas hujan biru dan dasi hitam, dengan headset berantena dan kabel LAN.
// Digambar sendiri, desain orisinal. Dipakai di MaskotPojok.jsx. Gerakannya di animasi.css.

// Mata sebelah kiri. Yang kanan memakai cerminannya.
const Mata = () => (
  <>
    <path d="M-62 8C-56 -7 -36 -11 -20 -1C-15 3 -15 9 -18 13C-28 22 -48 22 -58 17Z" fill="#fff" stroke="none"/>
    <circle cx="-37" cy="6" r="10" fill="#2fb5a5" strokeWidth="2.500"/>
    <path d="M-47 4A10 10 0 0 1 -27 4Z" fill="#0b5c55" stroke="none"/>
    <circle cx="-37" cy="6" r="4" fill="#0a1017" stroke="none"/>
    <circle cx="-41" cy="1.500" r="2.800" fill="#fff" stroke="none"/>
    <path d="M-68 11C-60 -12 -34 -17 -14 -3Q-12 0 -11 5C-28 -7 -48 -7 -58 6Q-60 10 -60 14Z" fill="#0a1017" strokeWidth="1"/>
    <path d="M-55 19C-45 24 -29 23 -20 15" fill="none" strokeWidth="2.200"/>
    <path d="M-58 -10C-48 -19 -32 -20 -19 -12" fill="none" strokeWidth="1.600"/>
  </>
);

export default function Maskot() {
  return (
    <svg
      viewBox="30 0 486 600"
      stroke="#0a1017"
      strokeWidth="3"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {/* Tudung di belakang */}
      <path d="M176 366C160 318 190 292 232 300L312 300C356 292 380 320 362 366L270 420Z" fill="#174a8a"/>
      {/* Rambut belakang */}
      <g transform="translate(272 208) rotate(6)"><path d="M-88 0C-102 44 -92 84 -112 112C-90 110 -76 100 -68 88C-68 104 -74 118 -84 130C-60 122 -48 108 -42 92L44 92C50 108 60 120 82 128C74 116 70 102 70 88C80 100 92 108 112 110C94 84 102 44 88 0Z" fill="#101a26"/></g>
      {/* Leher */}
      <path d="M236 290L234 352L206 372L272 424L338 370L312 350L310 290Z" fill="#fbdcc4"/>
      <path d="M236 300C254 330 292 334 310 300L311 340C290 362 252 356 235 334Z" fill="#e3a98a" stroke="none"/>
      <path d="M250 372L266 392M296 370L284 390" strokeWidth="2"/>
      {/* Kemeja */}
      <path d="M206 366C176 384 150 396 140 420L150 610L410 610L406 420C394 394 368 382 336 366L272 424Z" fill="#f6f4ea"/>
      <path d="M206 440L222 500L210 610L150 610L146 440ZM338 436L330 520L344 610L410 610L406 430Z" fill="#d3d8cc" stroke="none"/>
      <path d="M214 452L226 498M332 448L322 506M218 540L210 604M328 548L338 604" strokeWidth="2"/>
      {/* Dasi */}
      <path d="M256 404L290 403L297 426L282 440L306 566L296 610L252 610L242 568L264 440L249 427Z" fill="#17202a"/>
      <path d="M282 446L300 562L293 602L286 602L290 560L276 446ZM258 410L268 408L266 432L256 426Z" fill="#44525f" stroke="none"/>
      <path d="M264 440Q274 446 282 440" strokeWidth="2.5" fill="none"/>
      {/* Kerah */}
      <path d="M230 344L196 372L232 442L272 402Z" fill="#fffef8"/><path d="M314 342L348 368L314 440L272 402Z" fill="#fffef8"/>
      <path d="M232 442L272 402L262 398L228 424ZM314 440L272 402L284 398L316 422Z" fill="#d3d8cc" stroke="none"/>
      <path d="M230 344L196 372L232 442L272 402ZM314 342L348 368L314 440L272 402Z" fill="none"/>
      {/* Jas hujan */}
      <path d="M202 352C176 344 160 356 158 372C122 386 86 398 70 432C46 484 40 550 34 610L188 610C194 540 190 470 178 418C172 396 184 372 202 352Z" fill="#3d9bff"/>
      <path d="M342 350C370 342 386 354 388 370C424 384 460 398 476 432C500 484 506 550 512 610L370 610C364 540 362 470 370 416C374 394 362 372 342 350Z" fill="#3d9bff"/>
      <path d="M202 352C184 372 172 396 178 418C190 470 194 540 188 610L160 610C170 540 168 470 154 424C150 402 164 380 158 372C160 356 176 344 202 352ZM476 432C500 484 506 550 512 610L452 610C462 560 462 500 446 454C462 462 470 448 476 432ZM370 416C362 470 364 540 370 610L390 610C384 540 384 470 392 428C396 402 380 380 342 350C362 372 374 394 370 416Z" fill="#1f62b5" stroke="none"/>
      <path d="M202 352C176 344 160 356 158 372C122 386 86 398 70 432C46 484 40 550 34 610L188 610C194 540 190 470 178 418C172 396 184 372 202 352ZM342 350C370 342 386 354 388 370C424 384 460 398 476 432C500 484 506 550 512 610L370 610C364 540 362 470 370 416C374 394 362 372 342 350Z" fill="none"/>
      <path d="M158 372C164 384 160 398 150 408M388 370C384 384 390 398 400 408M440 440C450 470 456 500 456 530M420 470C426 500 428 520 426 540" fill="none" strokeWidth="2.200"/>
      <path d="M400 548L510 534L512 562L402 578Z" fill="#ffffff" strokeWidth="2"/>
      {/* Kartu nama */}
      <g transform="rotate(4 420 470)"><path d="M396 440h44v58h-44Z" fill="#fff" strokeWidth="2.500"/><path d="M396 440h44v12h-44Z" fill="#111823" strokeWidth="2"/><path d="M407 470a16 16 0 0 1 22 0M412 477a9 9 0 0 1 12 0M418 484v.1" stroke="#111823" strokeWidth="3.500" fill="none"/></g>
      {/* Tangan memegang kabel LAN */}
      <path d="M134 612C140 580 132 560 130 520" fill="none" strokeWidth="12"/><path d="M134 612C140 580 132 560 130 520" fill="none" stroke="#2fb5a5" strokeWidth="7"/>
      <path d="M126 460C124 440 124 424 128 404" fill="none" strokeWidth="12"/><path d="M126 460C124 440 124 424 128 404" fill="none" stroke="#2fb5a5" strokeWidth="7"/>
      <g transform="rotate(8 128 380)"><path d="M112 352h32v46l-6 10h-20l-6-10Z" fill="#eafaff"/><path d="M118 352v14M124 352v14M130 352v14M138 352v14" stroke="#d99a2b" strokeWidth="2.500"/><path d="M120 376h16v18h-16Z" fill="#bfe3ee" strokeWidth="2"/></g>
      <path d="M92 612C94 580 88 556 84 536L168 526C176 556 180 584 180 612Z" fill="#3d9bff"/><path d="M92 612C94 580 88 556 84 536L108 533C116 560 118 586 116 612Z" fill="#1f62b5" stroke="none"/><path d="M82 536L170 525L174 545L86 556Z" fill="#ffffff" strokeWidth="2.500"/>
      <path d="M88 534C78 510 74 488 84 470C88 458 100 452 112 452L152 446C168 446 174 456 172 470C176 492 172 512 164 526Z" fill="#fbdcc4"/>
      <path d="M88 534C78 510 74 488 84 470C92 490 96 512 108 531ZM112 500C130 506 150 504 168 496C166 508 168 516 164 526L120 531Z" fill="#eab795" stroke="none"/>
      <path d="M112 452C104 466 106 480 116 488C132 494 150 488 156 478C150 468 134 466 126 470" fill="#fbdcc4" strokeWidth="2.500"/>
      <path d="M138 449C146 456 150 464 152 474M154 447C162 456 166 466 166 480M120 504C134 508 152 506 166 498" fill="none" strokeWidth="2"/>
      {/* Kepala */}
      <g transform="translate(272 208) rotate(6)">
        <path d="M-76 0C-96 -14 -102 6 -96 24C-92 40 -82 48 -72 40Z" fill="#fbdcc4"/><path d="M-90 8C-84 12 -80 20 -82 30" fill="none" strokeWidth="2"/>
        <path d="M-80 -50C-84 0 -80 24 -72 46C-60 72 -32 98 -12 110Q0 116 12 110C34 98 60 72 72 46C80 24 84 0 80 -50Z" fill="#ffe9d8"/>
        <path d="M-80 -50L80 -50C84 0 80 24 72 46C60 72 34 98 12 110Q8 112 4 112C34 88 58 58 62 20C64 8 60 0 56 -10C50 -2 46 -4 40 -10C36 -20 32 -28 26 -36C26 -10 18 18 8 34C6 14 0 -10 -8 -28C-12 -14 -18 -2 -28 6C-30 -6 -34 -16 -38 -24C-42 -12 -48 -4 -58 -2C-60 -10 -62 -18 -66 -24C-66 0 -70 20 -76 34C-80 14 -82 -8 -80 -50Z" fill="#f2bd9c" stroke="none"/>
        <g className="mata"><Mata /><g transform="scale(-1 1)"><Mata /></g></g>
        <path d="M-68 -20C-52 -34 -32 -30 -13 -17L-14 -12C-32 -23 -50 -25 -66 -15ZM68 -28C52 -42 32 -38 13 -23L14 -18C32 -30 50 -33 66 -23Z" fill="#16202d" strokeWidth="1"/>
        <path d="M5 26L-3 45L7 48" fill="none" strokeWidth="2.200"/>
        <path d="M-34 62C-14 71 20 69 42 54C41 78 24 94 5 95C-14 95 -28 82 -34 62Z" fill="#5c1518" strokeWidth="2.800"/>
        <path d="M-32 64C-14 71 20 69 41 56L38 66C20 78 -12 79 -28 72Z" fill="#fff" stroke="none"/><path d="M24 70L28 82L34 67Z" fill="#fff" strokeWidth="1.500"/><path d="M-28 72C-12 79 14 78 25 73" fill="none" strokeWidth="1.500"/>
        <path d="M-14 89C-8 80 12 79 21 87C12 94 -4 96 -14 89Z" fill="#e8707a" stroke="none"/>
        <path d="M-40 58Q-36 60 -34 64M45 50Q44 54 41 56M-8 102Q2 105 12 101" fill="none" strokeWidth="2"/>
        {/* Rambut depan */}
        <path d="M-92 40C-104 14 -112 -8 -108 -36C-118 -40 -128 -36 -138 -30C-130 -58 -120 -78 -106 -92C-114 -102 -124 -104 -136 -102C-116 -126 -92 -140 -70 -148C-72 -160 -80 -170 -92 -176C-60 -182 -32 -176 -14 -164C-8 -178 4 -190 20 -196C14 -180 18 -170 24 -162C62 -166 96 -144 110 -108C120 -112 132 -110 144 -102C128 -96 120 -84 120 -70C130 -50 136 -34 148 -24C134 -22 122 -28 114 -32C114 -8 112 14 122 36C108 32 98 22 92 10C92 22 90 34 84 44C80 20 76 0 84 -50C86 -24 84 0 76 24C72 -4 68 -24 58 -46C58 -32 52 -22 42 -14C42 -34 36 -50 26 -66C28 -36 22 -4 6 22C6 -10 0 -40 -10 -64C-12 -42 -16 -22 -28 -8C-28 -28 -32 -46 -38 -60C-42 -42 -48 -28 -58 -18C-58 -34 -62 -44 -66 -52C-66 -26 -72 2 -82 24C-82 32 -86 38 -92 40Z" fill="#2b3b4c"/>
        <path d="M-92 40C-104 14 -112 -8 -108 -36C-104 -20 -96 -14 -92 -20C-92 -40 -88 -56 -78 -72C-82 -40 -82 0 -92 40ZM122 36C108 32 98 22 92 10C92 22 90 34 84 44C80 20 80 0 88 -40C94 -30 96 -20 104 -14C108 -22 112 -28 114 -32C114 -8 112 14 122 36ZM6 22C6 -10 0 -40 -10 -64C-4 -70 0 -80 0 -92C10 -66 14 -30 6 22ZM76 24C72 -4 68 -24 58 -46C62 -56 62 -66 60 -78C76 -50 82 -10 76 24ZM-58 -18C-58 -34 -62 -44 -66 -52C-60 -60 -58 -70 -58 -80C-52 -60 -52 -40 -58 -18Z" fill="#18242f" stroke="none"/>
        <path d="M-84 -92C-70 -118 -48 -130 -26 -134L-38 -116L-46 -122L-54 -102L-62 -110L-72 -88ZM-6 -136C14 -138 36 -134 54 -124L46 -112L36 -120L26 -106L14 -122L4 -112ZM70 -112C82 -100 90 -86 94 -70L86 -78L82 -90Z" fill="#6d8399" stroke="none"/>
        <path d="M-14 -164C-20 -150 -22 -140 -20 -128M24 -162C16 -150 14 -142 16 -130M-70 -148C-62 -142 -56 -136 -54 -128M-106 -92C-98 -90 -92 -84 -90 -76M110 -108C104 -104 100 -98 98 -90" fill="none" strokeWidth="2"/>
        {/* Headset */}
        <path d="M96 -6L118 -118" strokeWidth="10"/><path d="M96 -6L118 -118" stroke="#ffffff" strokeWidth="5"/><circle cx="118" cy="-120" r="6" fill="#3d9bff" strokeWidth="2.500"/>
        <path d="M80 -14C102 -20 112 0 110 22C108 42 94 50 80 44C74 24 74 4 80 -14Z" fill="#ffffff"/><path d="M94 -16C108 -10 112 6 110 22C108 42 94 50 80 44C96 34 100 6 94 -16Z" fill="#b9bcbf" stroke="none"/><circle cx="92" cy="14" r="8" fill="#111823" strokeWidth="2"/>
        <path d="M82 40C78 66 62 84 44 88" fill="none" strokeWidth="5"/><path d="M50 82l-14 6 4 8 14-6Z" fill="#0a1017"/>
      </g>
    </svg>
  );
}
