# Kau Goreskan — Supabase Photo Studio

## Isi project
- `index.html` — tampilan website
- `style.css` — desain
- `script.js` — akses kamera, ambil foto, upload ke Supabase Storage, simpan metadata ke tabel
- `supabase-setup.sql` — setup bucket, tabel, dan policy demo
- `test-camera.html` — halaman test kamera sederhana untuk debugging
- `start-server.bat` — script Windows untuk auto-start local server
- `TROUBLESHOOTING.md` — panduan lengkap mengatasi masalah kamera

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

### Windows
Double-klik file `start-server.bat` atau jalankan di command prompt:
```cmd
start-server.bat
```

### Manual (semua OS)
Pilih salah satu:

**Node.js:**
```bash
npx --yes http-server . -p 8000
```

**Python 3:**
```bash
python -m http.server 8000
```

**PHP:**
```bash
php -S localhost:8000
```

Lalu buka browser ke: `http://localhost:8000`

⚠️ **PENTING**: Kamera browser **HARUS** diakses via:
- ✅ `https://...` atau
- ✅ `http://localhost` / `http://127.0.0.1`
- ❌ TIDAK via `file://` atau IP lokal `http://192.168...`

### Troubleshooting
Jika kamera tidak muncul:
1. **Test dulu** dengan buka `test-camera.html` untuk debugging
2. Pastikan browser **mengizinkan akses kamera** saat diminta
3. Lihat **Console browser** (F12) untuk error messages
4. Baca panduan lengkap di `TROUBLESHOOTING.md`

## Cara kerja penyimpanan
- File foto (JPG) masuk ke **Supabase Storage**, bucket `photos`.
- Baris metadata `file_path` dan `created_at` masuk ke tabel `public.photos`.
- Galeri membaca metadata tabel lalu menampilkan URL foto dari bucket.

## Catatan keamanan
SQL di atas adalah konfigurasi prototipe yang mengizinkan pengunjung anonim membaca dan mengunggah foto. Jangan gunakan untuk foto pribadi atau produksi tanpa autentikasi, pembatasan akses, kuota, dan kebijakan RLS yang sesuai. Bucket public berarti siapa pun yang memiliki URL foto dapat melihatnya.
