import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import test from 'node:test';
import { kataMaskot, keahlian, kegiatan, pekerjaan, pendidikan, pengalaman, profil, proyek, sertifikat } from './isi.js';
import { bulan, labelLama } from './waktu.js';

const TANGGAL = /^20\d\d-(0[1-9]|1[0-2])$/;
const adaDiPublic = file => existsSync(new URL(`../public${file}`, import.meta.url));

test('label lama', () => {
  assert.equal(labelLama({ mulai: '2026-11', selesai: '' }, bulan('2026-12')), '2 months');
  assert.equal(labelLama({ mulai: '2026-12', selesai: '' }, bulan('2026-12')), '1 month');
  assert.equal(labelLama({ mulai: '2022-10', selesai: '2025-10' }), '3 years 1 month');
  assert.equal(labelLama({ mulai: '2021-09', selesai: '2025-08' }), '4 years');
});

test('tanggal di isi.js valid', () => {
  for (const r of [...pengalaman, ...pendidikan]) {
    assert.match(r.mulai, TANGGAL, r.posisi);
    if (r.selesai) {
      assert.match(r.selesai, TANGGAL, r.posisi);
      assert.ok(bulan(r.selesai) >= bulan(r.mulai), `${r.posisi}: selesai sebelum mulai`);
    }
  }
  for (const s of sertifikat) if (s.tanggal) assert.match(s.tanggal, TANGGAL, s.nama);
});

test('id pekerjaan cocok dengan diagram di hero', () => {
  assert.deepEqual(pekerjaan.map(p => p.id).sort(), ['cctv', 'devices', 'network', 'server']);
});

test('maskot punya kata untuk hero dan tiap menu', () => {
  const menu = readFileSync(new URL('./App.jsx', import.meta.url), 'utf8').matchAll(/href: '(#\w+)'/g);
  assert.deepEqual(Object.keys(kataMaskot), ['', ...[...menu].map(m => m[1])]);
});

test('proyek punya gambar atau langkah, dan linknya https', () => {
  for (const p of proyek) {
    assert.ok(p.gambar ? adaDiPublic(p.gambar) : p.langkah.length, `${p.nama}: gambar`);
    for (const link of [p.kode, p.situs]) if (link) assert.match(link, /^https:\/\//, p.nama);
  }
});

test('instagram berupa username saja', () => {
  assert.match(profil.instagram, /^[\w.]*$/);
});

test('tiket lengkap, file logo, foto, dan sertifikat ada', () => {
  for (const k of [...keahlian, ...kegiatan, ...pekerjaan]) assert.ok(adaDiPublic(k.logo), `${k.logo}: file logo tidak ada`);
  if (profil.foto) assert.ok(adaDiPublic(profil.foto), `${profil.foto}: foto muka tidak ada`);
  for (const p of pekerjaan) {
    for (const t of p.tiket) assert.ok(t.masalah && t.tindakan && t.hasil, `${p.judul}: tiket belum lengkap`);
    if (p.foto) assert.ok(p.foto.keterangan && adaDiPublic(p.foto.file), `${p.judul}: foto`);
  }
  for (const s of sertifikat) {
    if (s.foto) assert.ok(adaDiPublic(s.foto), `${s.nama}: file foto tidak ada`);
    if (s.tautan) assert.match(s.tautan, /^https:\/\//, s.nama);
  }
});
