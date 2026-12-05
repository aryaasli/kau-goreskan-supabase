# 🔧 Troubleshooting Kamera Tidak Muncul

## Langkah-langkah Debug

### 1. **Buka test-camera.html**
Buka file `test-camera.html` di browser untuk test kamera secara sederhana.
File ini akan menampilkan log detail untuk membantu identifikasi masalah.

### 2. **Pastikan Menggunakan HTTPS atau localhost**
Akses kamera membutuhkan **Secure Context**:
- ✅ `https://...`
- ✅ `http://localhost:...`
- ✅ `http://127.0.0.1:...`
- ❌ `http://192.168...` (IP lokal tidak secure)
- ❌ `file:///...` (buka file langsung tidak disarankan)

**Cara menjalankan local server:**
```bash
# Jika punya Node.js
npx http-server . -p 8000

# Atau dengan Python 3
python -m http.server 8000

# Atau dengan PHP
php -S localhost:8000
```

Lalu buka: `http://localhost:8000`

### 3. **Izinkan Akses Kamera**
Ketika browser meminta izin, klik **Allow/Izinkan**.

**Jika sudah pernah block:**
- **Chrome/Edge**: Klik ikon 🔒 atau 🎥 di address bar → Site settings → Kamera → Allow
- **Firefox**: Klik ikon 🔒 di address bar → Permissions → Camera → Allow
- **Safari**: Safari → Settings → Websites → Camera → Allow untuk site ini

### 4. **Periksa Browser Console**
1. Buka Developer Tools (F12)
2. Lihat tab **Console**
3. Cari error merah atau pesan warning

### 5. **Common Errors**

#### ❌ "NotAllowedError" / "PermissionDeniedError"
**Penyebab:** Izin kamera ditolak
**Solusi:** Izinkan akses kamera (lihat langkah 3)

#### ❌ "NotFoundError" / "DevicesNotFoundError"
**Penyebab:** Kamera tidak ditemukan
**Solusi:** 
- Pastikan perangkat punya kamera (laptop/PC butuh webcam)
- Periksa Device Manager (Windows) apakah kamera terdeteksi
- Restart browser atau perangkat

#### ❌ "NotReadableError" / "TrackStartError"
**Penyebab:** Kamera sedang digunakan aplikasi lain
**Solusi:** 
- Tutup aplikasi lain yang menggunakan kamera (Zoom, Teams, Skype, dll)
- Tutup tab browser lain yang akses kamera
- Restart browser

#### ❌ "OverconstrainedError"
**Penyebab:** Setting resolusi tidak didukung kamera
**Solusi:** Sudah ada fallback otomatis di script.js baru

#### ❌ "TypeError: navigator.mediaDevices is undefined"
**Penyebab:** Browser tidak support atau tidak di HTTPS/localhost
**Solusi:** 
- Update browser ke versi terbaru
- Jalankan via localhost (lihat langkah 2)

#### ❌ "Video not playing" / hitam terus
**Penyebab:** Video element tidak autoplay atau blocked
**Solusi:**
- Pastikan ada atribut `autoplay playsinline muted` di tag video
- Cek di Console ada error video playback
- Di browser settings, allow autoplay untuk site ini

### 6. **Test di Browser Berbeda**
Jika masih error, coba buka di browser lain:
- Google Chrome (paling recommended)
- Microsoft Edge
- Firefox
- Safari (macOS/iOS)

### 7. **Periksa Sistem**

**Windows:**
- Settings → Privacy → Camera → pastikan "Allow apps to access your camera" ON
- Device Manager → Cameras → pastikan driver terinstall

**macOS:**
- System Preferences → Security & Privacy → Camera → centang browser yang digunakan

**Linux:**
- Cek webcam terdeteksi: `ls /dev/video*`
- Test dengan: `ffplay /dev/video0`

### 8. **Mobile Browser**

**Android Chrome:**
- Settings → Site Settings → Camera → Allow

**iOS Safari:**
- Settings → Safari → Camera → Allow

**Catatan:** Beberapa Android browser (selain Chrome) kadang tidak reliable untuk akses kamera.

---

## Perubahan yang Sudah Dilakukan

✅ **script.js sudah diperbaiki dengan:**
1. Error handling lebih detail dengan pesan spesifik per error type
2. Fallback otomatis ke basic constraints jika high-res gagal
3. Console logging untuk debug
4. Canvas transform reset sebelum capture
5. Video metadata event handler yang lebih robust

✅ **test-camera.html dibuat untuk:**
- Testing cepat tanpa kompleksitas full app
- Debug log real-time
- Informasi browser support

---

## Jika Masih Gagal

1. **Screenshot error message** di Console (F12)
2. **Jalankan test-camera.html** dan screenshot debug log
3. **Info browser & OS:** contoh: Chrome 120 / Windows 11
4. **Sudah di localhost/HTTPS?**
5. **Izin kamera sudah diallow?**

Dengan info ini bisa dibantu troubleshoot lebih lanjut! 🎯
