# Kau Goreskan — Supabase Photo Studio

## Isi project
- `index.html` — tampilan website
- `style.css` — desain
- `script.js` — akses kamera, ambil foto, upload ke Supabase Storage, simpan metadata ke tabel
- `supabase-setup.sql` — setup bucket, tabel, dan policy demo

## 1. Siapkan Supabase
1. Buat project di https://supabase.com/
2. Buka **SQL Editor** > **New query**.
3. Salin seluruh isi `supabase-setup.sql`, lalu klik **Run**.
4. Buka **Project Settings** > **API**.
5. Salin **Project URL** dan **anon / publishable key**.

## 2. Hubungkan website
Buka `script.js`, lalu ganti:
- `PASTE_YOUR_SUPABASE_PROJECT_URL`
- `PASTE_YOUR_SUPABASE_ANON_KEY`

Gunakan anon/publishable key saja di browser. JANGAN pernah memasukkan `service_role` key ke file frontend.

## 3. Jalankan website
Di folder project, jalankan server lokal. Jika Node.js sudah terpasang:
```bash
npx --yes http-server . -p 8000
```
Buka `http://localhost:8000`.

Kamera browser membutuhkan localhost atau HTTPS. Saat diminta, izinkan akses kamera.

## Cara kerja penyimpanan
- File foto (JPG) masuk ke **Supabase Storage**, bucket `photos`.
- Baris metadata `file_path` dan `created_at` masuk ke tabel `public.photos`.
- Galeri membaca metadata tabel lalu menampilkan URL foto dari bucket.

## Catatan keamanan
SQL di atas adalah konfigurasi prototipe yang mengizinkan pengunjung anonim membaca dan mengunggah foto. Jangan gunakan untuk foto pribadi atau produksi tanpa autentikasi, pembatasan akses, kuota, dan kebijakan RLS yang sesuai. Bucket public berarti siapa pun yang memiliki URL foto dapat melihatnya.
