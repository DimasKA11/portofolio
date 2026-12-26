// Semua isi website ada di sini, ditulis dalam bahasa Inggris.
// Bagian yang kosong ('' atau []) tidak ditampilkan.

// Tampil di hero dan kontak. Kalau nama atau posisi berubah, ubah juga judul di index.html.
export const profil = {
  nama: 'Dimas Kartiko Aji',
  foto: '/photos/dimas.webp', // foto muka untuk hero. Kalau dikosongkan, tidak tampil.
  posisi: 'IT Support, Network & Server',
  ringkasan:
    'Technical Consultant at PT Intikom Berlian Mustika. BNSP-certified Junior Network Administrator.',
  lokasi: 'Depok, West Java, Indonesia',
  email: 'kartikoajid@gmail.com',
  linkedin: 'linkedin.com/in/dimas-kartiko-aji',
  instagram: '' // username saja, tanpa @. Selama kosong, tombolnya tidak tampil.
};

// Tanggal ditulis 'TAHUN-BULAN'. selesai: '' artinya masih berjalan. Urutkan dari yang terbaru.
// tag = kata kunci singkat, paling banyak 4 supaya tetap cepat dilihat.
export const pengalaman = [
  {
    posisi: 'Technical Consultant',
    tempat: 'PT Intikom Berlian Mustika',
    mulai: '2026-11',
    selesai: '',
    tag: ['Server setup', 'Documentation']
  },
  {
    posisi: 'IT Support Intern',
    tempat: 'Merlynn Park Hotel, Jakarta',
    mulai: '2025-12',
    selesai: '2026-06',
    tag: ['CCTV', 'Network', 'PCs & printers', 'RFID keys']
  },
  {
    posisi: 'Server & Network Division',
    tempat: 'PT Menara Indonesia, South Tangerang',
    mulai: '2024-10',
    selesai: '2025-01',
    tag: ['Docker', 'Proxmox', 'CI/CD']
  },
  {
    posisi: 'Creative Department Intern',
    tempat: 'GOVOKASi, Jakarta',
    mulai: '2024-07',
    selesai: '2024-08',
    tag: ['Graphic design']
  },
  {
    posisi: 'Informatics Laboratory Assistant',
    tempat: 'Institut Teknologi Indonesia, South Tangerang',
    mulai: '2022-10',
    selesai: '2025-10',
    tag: ['Teaching', 'Linux', 'MySQL', 'Networking']
  }
];

export const pendidikan = [
  {
    posisi: 'Informatics Engineering',
    tempat: 'Institut Teknologi Indonesia, South Tangerang',
    mulai: '2021-09',
    selesai: '2025-08',
    tag: ['GPA 3.66']
  },
  {
    posisi: 'Senior High School, Science',
    tempat: 'SMAN 6 Kota Tangerang Selatan',
    mulai: '2017-07',
    selesai: '2020-06',
    tag: []
  }
];

/* id dipakai oleh diagram di hero, jadi jangan diganti.
   warna: 'oranye', 'biru', 'hijau', atau 'cokelat'
   Di rak hanya tampil logo, judul, dan tag. tempat, poin, dan tiket muncul setelah "Details" diklik.
   Contoh tiket:  tiket: [{ masalah: '...', tindakan: '...', hasil: '...' }]
   Contoh foto:   foto: { file: '/photos/server-rack.jpg', keterangan: 'Server rack after tidying the cables' } */
export const pekerjaan = [
  {
    id: 'server',
    warna: 'oranye',
    logo: '/logos/server.svg',
    judul: 'Servers',
    tag: ['Proxmox', 'Docker', 'Ubuntu Server'],
    tempat: 'PT Menara Indonesia and PT Intikom Berlian Mustika',
    poin: [
      'Built virtual environments with Proxmox and Ubuntu Server',
      'Used Docker for a backend API and CI/CD for applications',
      'Ran load testing on the kampusgratis.id website',
      'Checked server setup steps and documented installations and upgrades'
    ],
    tiket: [],
    foto: ''
  },
  {
    id: 'cctv',
    warna: 'biru',
    logo: '/logos/cctv.svg',
    judul: 'CCTV & NVR',
    tag: ['Hikvision', 'Vivotek', 'Seetong'],
    tempat: 'Merlynn Park Hotel',
    poin: [
      'Installed and configured NVRs and cameras across the hotel',
      'Worked with Hikvision, Vivotek, and Seetong devices'
    ],
    tiket: [],
    foto: ''
  },
  {
    id: 'network',
    warna: 'hijau',
    logo: '/logos/wifi.svg',
    judul: 'Network',
    tag: ['Access points', 'Switches', 'Ruijie', 'TP-Link'],
    tempat: 'Merlynn Park Hotel',
    poin: [
      'Troubleshot network issues on access points and switches',
      'Worked with Ruijie and TP-Link devices',
      'Configured telephone cabling'
    ],
    tiket: [],
    foto: ''
  },
  {
    id: 'devices',
    warna: 'cokelat',
    logo: '/logos/pc.svg',
    judul: 'User devices',
    tag: ['PCs', 'Printers', 'Android TV', 'RFID keys'],
    tempat: 'Merlynn Park Hotel',
    poin: [
      'Fixed computer, printer, and scanner problems',
      'Configured and repaired Android TVs',
      'Managed RFID room keys'
    ],
    tiket: [],
    foto: ''
  }
];

// Satu baris menjadi satu segi enam. 12 paling pas, kelipatan 12 mengisi barisnya penuh. Logonya disimpan di public/logos/.
export const keahlian = [
  { nama: 'Cisco', keterangan: 'Computer networking', logo: '/logos/cisco.svg' },
  { nama: 'TP-Link', keterangan: 'Access points, switches', logo: '/logos/tplink.svg' },
  { nama: 'CCTV & NVR', keterangan: 'Installation and setup', logo: '/logos/cctv.svg' },
  { nama: 'Linux', keterangan: 'Servers', logo: '/logos/linux.svg' },
  { nama: 'Ubuntu Server', keterangan: 'Virtual environments', logo: '/logos/ubuntu.svg' },
  { nama: 'Proxmox', keterangan: 'Virtualization', logo: '/logos/proxmox.svg' },
  { nama: 'Docker', keterangan: 'Containers, CI/CD', logo: '/logos/docker.svg' },
  { nama: 'MySQL', keterangan: 'Databases', logo: '/logos/mysql.svg' },
  { nama: 'Alibaba Cloud', keterangan: 'Cloud computing', logo: '/logos/alibabacloud.svg' },
  { nama: 'JavaScript', keterangan: 'Web development', logo: '/logos/javascript.svg' },
  { nama: 'Figma', keterangan: 'UI/UX design', logo: '/logos/figma.svg' },
  { nama: 'Adobe Creative Suite', keterangan: 'Graphic design', logo: '/logos/design.svg' }
];

/* Proyek dari GitHub. Yang paling atas tampil paling dulu.
   gambar:  screenshot 960 x 600 di public/projects/. Kalau tidak ada, isi langkah untuk ditampilkan seperti terminal.
   kode dan situs: link GitHub dan website yang sudah jalan. Kosongkan kalau tidak ada. */
export const proyek = [
  {
    nama: 'Backend CI/CD pipeline',
    keterangan: 'Builds and redeploys a small API on every push',
    tahun: '2024',
    tag: ['Docker', 'GitHub Actions', 'Prometheus', 'Grafana'],
    gambar: '',
    langkah: ['git push', 'docker build', 'docker push', 'docker pull', 'docker run'],
    kode: 'https://github.com/DimasKA11/magang-kampusgratis-backend',
    situs: ''
  },
  {
    nama: 'Patoenk-ngan',
    keterangan: 'Splits group expenses and shows who pays whom',
    tahun: '2026',
    tag: ['Next.js', 'TypeScript', 'PostgreSQL'],
    gambar: '/projects/patoenk-ngan.webp',
    langkah: [],
    kode: 'https://github.com/DimasKA11/patoenk-ngan',
    situs: 'https://patoenk-ngan.vercel.app'
  },
  {
    nama: 'Dompehku',
    keterangan: 'Offline money tracker for Android',
    tahun: '2026',
    tag: ['React Native', 'Expo', 'SQLite'],
    gambar: '/projects/dompehku.webp',
    langkah: [],
    kode: 'https://github.com/DimasKA11/dompehku',
    situs: ''
  },
  {
    nama: 'TokoKita',
    keterangan: 'Online store, capstone by a team of five',
    tahun: '2023',
    tag: ['React', 'Redux', 'Tailwind CSS'],
    gambar: '/projects/tokokita.webp',
    langkah: [],
    kode: 'https://github.com/DimasKA11/Vocasia-FE1-KEL5',
    situs: 'https://vocasia-fe-1-kel-5.vercel.app'
  }
];

// Proyek kampus dan organisasi. Tampil seperti daftar file di terminal.
export const kegiatan = [
  { nama: 'Expense tracker app', keterangan: 'Project analyst, 2023', logo: '/logos/wallet.svg' },
  { nama: 'OwLearn e-learning app', keterangan: 'UI/UX designer, 2022', logo: '/logos/figma.svg' },
  { nama: 'DKM Al-Bayan', keterangan: 'Campus mosque, event lead', logo: '/logos/mosque.svg' },
  { nama: 'Student press', keterangan: 'Photographer and editor', logo: '/logos/camera.svg' }
];

/* Enam pertama selalu tampil dan yang paling atas paling besar. Sisanya di balik tombol "Show all".
   tanggal: 'YYYY-MM', kosongkan kalau tidak tertulis di sertifikatnya
   foto:    simpan gambarnya di public/certificates/, lalu tulis '/certificates/nama.webp'
   tautan:  link verifikasi dari penerbit, kalau ada. Harus diawali https:// */
export const sertifikat = [
  { nama: 'Junior Network Administrator', penerbit: 'VSGA, Kominfo', tanggal: '2023-08', foto: '/certificates/vsga-junior-network.webp', tautan: '' },
  { nama: 'Google IT Support', penerbit: 'Google on Coursera', tanggal: '2024-08', foto: '/certificates/google-it-support.webp', tautan: '' },
  { nama: 'Red Hat System Administration I (RH124)', penerbit: 'Red Hat Academy', tanggal: '2024-09', foto: '/certificates/redhat-rh124.webp', tautan: '' },
  { nama: 'Red Hat System Administration II (RH134)', penerbit: 'Red Hat Academy', tanggal: '2024-09', foto: '/certificates/redhat-rh134.webp', tautan: '' },
  { nama: 'Red Hat Linux Automation with Ansible (RH294)', penerbit: 'Red Hat Academy', tanggal: '2024-09', foto: '/certificates/redhat-rh294.webp', tautan: '' },
  { nama: 'AWS Cloud Practitioner Essentials', penerbit: 'Dicoding', tanggal: '2024-03', foto: '/certificates/dicoding-aws.webp', tautan: '' },
  { nama: 'The Bits and Bytes of Computer Networking', penerbit: 'Google on Coursera', tanggal: '2024-06', foto: '/certificates/google-networking.webp', tautan: '' },
  { nama: 'System Administration and IT Infrastructure Services', penerbit: 'Google on Coursera', tanggal: '2024-08', foto: '/certificates/google-system-administration.webp', tautan: '' },
  { nama: 'IT Security', penerbit: 'Google on Coursera', tanggal: '2024-08', foto: '/certificates/google-it-security.webp', tautan: '' },
  { nama: 'Operating Systems and You', penerbit: 'Google on Coursera', tanggal: '2024-08', foto: '/certificates/google-operating-systems.webp', tautan: '' },
  { nama: 'Technical Support Fundamentals', penerbit: 'Google on Coursera', tanggal: '2024-05', foto: '/certificates/google-support-fundamentals.webp', tautan: '' },
  { nama: 'Alibaba Cloud Certified Developer', penerbit: 'Alibaba Cloud', tanggal: '2024-03', foto: '/certificates/alibaba-developer.webp', tautan: '' },
  { nama: 'Alibaba Cloud Fundamental Training', penerbit: 'Alibaba Cloud', tanggal: '2025-04', foto: '/certificates/alibaba-fundamental.webp', tautan: '' },
  { nama: 'Fundamentals of Cloud Computing', penerbit: 'Alibaba Cloud', tanggal: '2025-04', foto: '/certificates/alibaba-cloud-computing.webp', tautan: '' },
  { nama: 'VPC Fundamentals', penerbit: 'Alibaba Cloud', tanggal: '2025-04', foto: '/certificates/alibaba-vpc.webp', tautan: '' },
  { nama: 'ECS Fundamentals', penerbit: 'Alibaba Cloud', tanggal: '2025-04', foto: '/certificates/alibaba-ecs.webp', tautan: '' },
  { nama: 'SLB Fundamentals', penerbit: 'Alibaba Cloud', tanggal: '2025-04', foto: '/certificates/alibaba-slb.webp', tautan: '' },
  { nama: 'OSS Fundamentals', penerbit: 'Alibaba Cloud', tanggal: '2025-04', foto: '/certificates/alibaba-oss.webp', tautan: '' },
  { nama: 'ApsaraDB RDS Fundamentals', penerbit: 'Alibaba Cloud', tanggal: '2025-04', foto: '/certificates/alibaba-rds.webp', tautan: '' },
  { nama: 'Auto Scaling Fundamentals', penerbit: 'Alibaba Cloud', tanggal: '2025-04', foto: '/certificates/alibaba-auto-scaling.webp', tautan: '' },
  { nama: 'CloudMonitor Fundamentals', penerbit: 'Alibaba Cloud', tanggal: '2025-04', foto: '/certificates/alibaba-cloudmonitor.webp', tautan: '' },
  { nama: 'Basic Cloud Account Security', penerbit: 'Alibaba Cloud', tanggal: '2025-04', foto: '/certificates/alibaba-account-security.webp', tautan: '' },
  { nama: 'A Practical Introduction to Cloud Computing', penerbit: 'EC-Council', tanggal: '2024-05', foto: '/certificates/eccouncil-cloud.webp', tautan: '' },
  { nama: 'Red Hat Academy Day', penerbit: 'Institut Teknologi Indonesia', tanggal: '2024-10', foto: '/certificates/redhat-academy-day.webp', tautan: '' },
  { nama: 'Frontend Independent Study (MSIB)', penerbit: 'Vocasia, Kampus Merdeka', tanggal: '2024-01', foto: '/certificates/msib-frontend.webp', tautan: '' },
  { nama: 'Frontend Developer', penerbit: 'Vocasia', tanggal: '2024-01', foto: '/certificates/vocasia-frontend.webp', tautan: '' },
  { nama: 'Web Programming Basics', penerbit: 'Dicoding', tanggal: '2024-04', foto: '/certificates/dicoding-web.webp', tautan: '' },
  { nama: 'JavaScript Programming Basics', penerbit: 'Dicoding', tanggal: '2024-04', foto: '/certificates/dicoding-javascript.webp', tautan: '' },
  { nama: 'Project Based Internship, Creative', penerbit: 'GOVOKASI', tanggal: '2024-07', foto: '/certificates/govokasi-internship.webp', tautan: '' },
  { nama: 'Professional Public Speaking', penerbit: 'Vocasia', tanggal: '2023-08', foto: '/certificates/vocasia-public-speaking.webp', tautan: '' },
  { nama: 'AI, Career and Business webinar', penerbit: 'One Home One Digital Talent', tanggal: '2021-10', foto: '/certificates/one-home-ai-webinar.webp', tautan: '' },
  { nama: 'Content Creator talk show', penerbit: 'Owltaku ITI', tanggal: '', foto: '/certificates/owltaku-talkshow.webp', tautan: '' }
];

// Kata-kata maskot di pojok kanan bawah, satu per bagian. Kuncinya sama dengan href di menu, '' untuk hero.
export const kataMaskot = {
  '': 'Hi! Looking for IT support?',
  '#experience': 'Blue means still on the job.',
  '#work': 'Click a rack unit to open it.',
  '#education': 'Informatics, class of 2025.',
  '#skills': 'The everyday toolkit.',
  '#projects': 'Built and pushed to GitHub.',
  '#certificates': 'Click one to see it full size.',
  '#contact': 'Say hi by email!'
};
