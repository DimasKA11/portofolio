// Animasi mengikuti setelan perangkat pengunjung. Yang tetap menyalakannya:
// - npm run dev, supaya selalu terlihat saat website dikerjakan
// - ?animation=on di alamat, dari tombol di pojok kiri bawah
const setelan = window.matchMedia('(prefers-reduced-motion: reduce)');
setelan.addEventListener('change', () => window.location.reload());

export const dipaksa = new URLSearchParams(window.location.search).get('animation') === 'on';
export const diam = setelan.matches && !dipaksa && !import.meta.env.DEV;

document.documentElement.classList.toggle('gerak', !diam);
