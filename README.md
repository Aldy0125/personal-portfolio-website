# Portofolio teknik Aldy Putra Manurung

[Situs portofolio saya](https://aldy0125.github.io/personal-portfolio-website/) memuat proyek jaringan komputer, pengembangan layanan sisi server, dan IoT. Situs menggunakan Next.js dan TypeScript, lalu diekspor menjadi halaman statis. Tautan artikel mengarah ke tulisan asli berbahasa Indonesia di Medium.

## Menjalankan di komputer sendiri

Gunakan Node.js 22 atau 24 dan pnpm. Jalankan perintah berikut dari folder utama repositori.

```sh
pnpm install --frozen-lockfile
pnpm dev
```

## Memperbarui isi situs

- `lib/profile.ts` menyimpan tautan media sosial, artikel, dan informasi kontak.
- `lib/projects.ts` berisi enam proyek pilihan serta penjelasan di jendela rincian proyek.
- `app/page.tsx` memuat perkenalan, pengalaman, dan pendidikan.
- Ganti `public/Aldy-Putra-Manurung-CV.pdf` untuk memperbarui CV yang dapat diunduh.
- Sampul proyek berupa ilustrasi. Lisensi huruf DM Sans tersedia di `app/fonts/OFL.txt`.
- `lib/portfolio-data.ts` menyimpan katalog lama sebagai referensi. Informasi kontak saat ini berasal dari `lib/profile.ts`.

## Menerbitkan ke GitHub Pages

Perintah `pnpm build:pages` menghasilkan situs statis untuk `https://aldy0125.github.io/personal-portfolio-website/`, memeriksa rujukan internal dan metadata, lalu membuat `out/.nojekyll`. Situs dapat berjalan tanpa layanan sisi server atau kunci API.

Pilih **Settings → Pages → Deploy from a branch → gh-pages → / (root)**. Setelah mengubah `main`, bangun ulang situs dan terbitkan seluruh isi `out`, termasuk berkas tersembunyi, ke cabang `gh-pages`. Cabang ini hanya berisi hasil ekspor dan perlu diperbarui secara terpisah.

Untuk alamat lain, isi `SITE_URL` dengan alamat utama yang diakhiri garis miring. Isi `PAGES_BASE` dengan awalan jalur tanpa garis miring di akhir atau kosongkan jika situs berada di akar domain. Jalankan `pnpm build` lalu `pnpm check:export`. Gunakan `PRIVATE_PREVIEW=1` untuk pratinjau yang meminta mesin pencari agar tidak mengindeks halaman.
