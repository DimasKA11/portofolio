// Hitungan tanggal untuk Pengalaman, Pendidikan, dan Sertifikat. Semua dalam satuan bulan.

// '2021-09' -> jumlah bulan, supaya jarak antar tanggal tinggal dikurangkan
export const bulan = teks => {
  const [tahun, bln] = teks.split('-').map(Number);
  return tahun * 12 + bln - 1;
};

// Kebalikannya: jumlah bulan -> 'Sep 2021'
export const labelBulan = b =>
  new Date(Math.floor(b / 12), b % 12).toLocaleDateString('en-US', { month: 'short', year: 'numeric' });

export const bulanIni = () => new Date().getFullYear() * 12 + new Date().getMonth();

// Lama di satu tempat, misalnya '3 years 1 month'. Bulan pertama dan terakhir ikut dihitung.
// Kalau belum selesai, dihitung sampai bulan ini, jadi bertambah sendiri.
export const labelLama = ({ mulai, selesai }, kini = bulanIni()) => {
  const lama = (selesai ? bulan(selesai) : kini) - bulan(mulai) + 1;
  const satuan = (n, nama) => n > 0 && `${n} ${nama}${n > 1 ? 's' : ''}`;
  return [satuan(Math.floor(lama / 12), 'year'), satuan(lama % 12, 'month')].filter(Boolean).join(' ');
};
