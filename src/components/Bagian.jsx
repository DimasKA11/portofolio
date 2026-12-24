import Latar from './Latar.jsx';

// Kerangka satu bagian halaman: setinggi layar, isinya di depan pemandangan.
// pemandangan = namanya di Latar.jsx. Pakai sebagai="footer" untuk penutup halaman.
export default function Bagian({ id, pemandangan, className = '', sebagai: Elemen = 'section', children }) {
  return (
    <Elemen className="bagian" id={id}>
      <Latar pemandangan={pemandangan} />
      <div className={`wrap isi ${className}`}>{children}</div>
    </Elemen>
  );
}
