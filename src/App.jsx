import Hero from './bagian/Hero.jsx';
import Keahlian from './bagian/Keahlian.jsx';
import Kegiatan from './bagian/Kegiatan.jsx';
import Kontak from './bagian/Kontak.jsx';
import Pekerjaan from './bagian/Pekerjaan.jsx';
import Pendidikan from './bagian/Pendidikan.jsx';
import Pengalaman from './bagian/Pengalaman.jsx';
import Sertifikat from './bagian/Sertifikat.jsx';
import Hujan from './components/Hujan.jsx';
import MaskotPojok from './components/MaskotPojok.jsx';
import Pembuka from './components/Pembuka.jsx';
import PillNav from './components/PillNav.jsx';
import { diam, perluTombol } from './gerak.js';
import { useMenuAktif, useMuncul, useScrollHalus } from './hooks.js';

// href harus sama dengan id bagiannya
const MENU = [
  { label: 'Experience', href: '#experience' },
  { label: 'Work', href: '#work' },
  { label: 'Education', href: '#education' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Certificates', href: '#certificates' },
  { label: 'Contact', href: '#contact' }
];

// Susunan seluruh halaman, dari lapisan paling belakang ke isi
export default function App() {
  useScrollHalus();
  useMuncul();
  const aktif = useMenuAktif(MENU);

  return (
    <>
      {/* Diam di tempat saat halaman di-scroll, di antara pemandangan dan isi tiap bagian */}
      <Hujan />

      {/* Terminal pembuka, menutupi halaman sekitar 4 detik */}
      <Pembuka />

      <header className="wrap">
        <PillNav
          logo="/logo.svg"
          logoAlt="Back to top"
          items={MENU}
          activeHref={aktif}
          theme="light"
          barColor="#e7e8e9"
          textColor="#111823"
          highlightColor="#1f62b5"
          itemStyle="pill"
          hoverEffect="fill"
          indicator="pill"
          size="lg"
          bounce={0.78}
          stretch={0.64}
          ariaLabel="Main menu"
        />
      </header>

      {/* Isi halaman. Urutannya sama dengan MENU. */}
      <main>
        <Hero />
        <Pengalaman />
        <Pekerjaan />
        <Pendidikan />
        <Keahlian />
        <Kegiatan />
        <Sertifikat />
      </main>
      <Kontak />

      <MaskotPojok aktif={aktif} />

      {/* Hanya muncul kalau perangkat pengunjung meminta animasi dikurangi */}
      {perluTombol && (
        <a className="btn tombol-gerak" href={diam ? '?' : '?animation=off'}>
          {diam ? 'Turn on animations' : 'Turn off animations'}
        </a>
      )}
    </>
  );
}
