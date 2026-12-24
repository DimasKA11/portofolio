// Animasi menyala untuk semua pengunjung, termasuk yang setelan perangkatnya meminta gerakan dikurangi.
// Mereka mendapat tombol di pojok kiri bawah untuk mematikannya lewat ?animation=off.
export const diam = new URLSearchParams(window.location.search).get('animation') === 'off';
export const perluTombol = diam || window.matchMedia('(prefers-reduced-motion: reduce)').matches;

document.documentElement.classList.toggle('gerak', !diam);
