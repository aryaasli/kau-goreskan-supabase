// 1) Isi dua nilai ini dari Supabase: Project Settings > API
const SUPABASE_URL = "https://itiegffmhkxxlcfrnyoq.supabase.co";
const SUPABASE_ANON_KEY = "sb_publishable_1ax5dR-DVVXGL3gg2t7kXA_IGP5XK2B";

// Nama bucket Storage dan tabel database yang dibuat pada langkah setup.
const BUCKET_NAME = "photos";
const TABLE_NAME = "photos";

const supabaseConfigured =
  SUPABASE_URL.startsWith("https://") &&
  !SUPABASE_URL.includes("PASTE_") &&
  !SUPABASE_ANON_KEY.includes("PASTE_");

const supabase = supabaseConfigured
  ? window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY)
  : null;

const video = document.getElementById("video");
const canvas = document.getElementById("canvas");
const preview = document.getElementById("preview");
const previewSection = document.getElementById("previewSection");
const cameraHint = document.getElementById("cameraHint");
const message = document.getElementById("message");
const captureButton = document.getElementById("capture");
const saveButton = document.getElementById("savePhoto");

let stream = null;
let facingMode = "user";
let capturedBlob = null;

function setMessage(text, isError = false) {
  message.textContent = text;
  message.style.color = isError ? "#ff8c8c" : "#d6ff65";
}

async function startCamera() {
  try {
    console.log("Mencoba mengakses kamera...");
    
    if (!navigator.mediaDevices?.getUserMedia) {
      throw new Error("Browser tidak mendukung kamera. Gunakan localhost atau HTTPS.");
    }
    
    // Stop stream yang sedang berjalan
    if (stream) {
      stream.getTracks().forEach(track => track.stop());
    }
    
    // Request camera access dengan constraints yang lebih fleksibel
    const constraints = {
      audio: false,
      video: {
        facingMode: facingMode,
        width: { ideal: 1920, max: 1920 },
        height: { ideal: 1080, max: 1080 }
      }
    };
    
    console.log("Requesting camera dengan constraints:", constraints);
    stream = await navigator.mediaDevices.getUserMedia(constraints);
    
    // Set video source
    video.srcObject = stream;
    
    // Tunggu video ready dan play
    video.onloadedmetadata = () => {
      console.log("Video metadata loaded, dimensi:", video.videoWidth, "x", video.videoHeight);
      video.play().then(() => {
        console.log("Video playing successfully");
        cameraHint.hidden = true;
        setMessage("Kamera siap. Ambil fotomu!");
      }).catch(err => {
        console.error("Error playing video:", err);
        setMessage("Gagal memutar video: " + err.message, true);
      });
    };
    
  } catch (error) {
    console.error("Camera error:", error);
    let errorMsg = "Kamera gagal dibuka: " + error.message;
    
    // Pesan error yang lebih spesifik
    if (error.name === "NotAllowedError" || error.name === "PermissionDeniedError") {
      errorMsg = "Izin kamera ditolak. Klik ikon kamera di address bar untuk mengizinkan akses.";
    } else if (error.name === "NotFoundError" || error.name === "DevicesNotFoundError") {
      errorMsg = "Kamera tidak ditemukan. Pastikan perangkat memiliki kamera.";
    } else if (error.name === "NotReadableError" || error.name === "TrackStartError") {
      errorMsg = "Kamera sedang digunakan aplikasi lain. Tutup aplikasi tersebut dan coba lagi.";
    } else if (error.name === "OverconstrainedError") {
      errorMsg = "Kamera tidak mendukung resolusi yang diminta. Mencoba dengan setting lebih rendah...";
      // Retry dengan constraints lebih rendah
      facingMode = "user";
      setTimeout(() => startCameraFallback(), 1000);
    } else if (error.name === "TypeError") {
      errorMsg = "Browser tidak mendukung akses kamera atau halaman tidak diakses via HTTPS/localhost.";
    }
    
    setMessage(errorMsg, true);
  }
}

// Fallback dengan constraints lebih rendah
async function startCameraFallback() {
  try {
    console.log("Trying fallback camera settings...");
    if (stream) stream.getTracks().forEach(track => track.stop());
    
    stream = await navigator.mediaDevices.getUserMedia({
      audio: false,
      video: true // Basic constraint tanpa resolusi spesifik
    });
    
    video.srcObject = stream;
    video.onloadedmetadata = () => {
      video.play().then(() => {
        cameraHint.hidden = true;
        setMessage("Kamera aktif dengan setting dasar.");
      });
    };
  } catch (err) {
    console.error("Fallback camera failed:", err);
    setMessage("Gagal mengakses kamera: " + err.message, true);
  }
}

document.getElementById("startCamera").addEventListener("click", startCamera);

document.getElementById("switchCamera").addEventListener("click", async () => {
  facingMode = facingMode === "user" ? "environment" : "user";
  await startCamera();
});

captureButton.addEventListener("click", () => {
  if (!stream || !video.videoWidth) {
    setMessage("Aktifkan kamera terlebih dahulu.", true);
    return;
  }
  
  console.log("Capturing photo, video size:", video.videoWidth, "x", video.videoHeight);
  
  canvas.width = video.videoWidth;
  canvas.height = video.videoHeight;
  const ctx = canvas.getContext("2d");
  
  // Reset transform before drawing
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  
  // Mirror untuk kamera depan
  if (facingMode === "user") {
    ctx.translate(canvas.width, 0);
    ctx.scale(-1, 1);
  }
  
  ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
  
  canvas.toBlob(blob => {
    if (!blob) {
      console.error("Failed to create blob from canvas");
      setMessage("Gagal mengambil foto. Coba lagi.", true);
      return;
    }
    console.log("Photo captured, blob size:", blob.size, "bytes");
    capturedBlob = blob;
    preview.src = URL.createObjectURL(blob);
    previewSection.hidden = false;
    previewSection.scrollIntoView({ behavior: "smooth", block: "start" });
    setMessage("Foto berhasil diambil. Periksa lalu simpan ke cloud.");
  }, "image/jpeg", 0.92);
});

document.getElementById("retake").addEventListener("click", () => {
  capturedBlob = null;
  preview.src = "";
  previewSection.hidden = true;
  setMessage("Silakan ambil foto lagi.");
});

saveButton.addEventListener("click", savePhoto);
document.getElementById("refreshGallery").addEventListener("click", loadGallery);

async function savePhoto() {
  if (!capturedBlob) {
    setMessage("Belum ada foto untuk disimpan.", true);
    return;
  }
  if (!supabase) {
    setMessage("Hubungkan Supabase dulu: isi SUPABASE_URL dan SUPABASE_ANON_KEY di script.js.", true);
    return;
  }

  saveButton.disabled = true;
  saveButton.textContent = "Menyimpan...";
  try {
    const fileName = `${Date.now()}-${crypto.randomUUID()}.jpg`;
    const filePath = fileName;

    // File gambar disimpan di Supabase Storage.
    const { error: uploadError } = await supabase.storage
      .from(BUCKET_NAME)
      .upload(filePath, capturedBlob, {
        contentType: "image/jpeg",
        upsert: false
      });
    if (uploadError) throw uploadError;

    // Informasi foto (nama file dan waktu) disimpan di tabel database.
    const { error: insertError } = await supabase
      .from(TABLE_NAME)
      .insert([{ file_path: filePath, created_at: new Date().toISOString() }]);
    if (insertError) {
      // Hindari file yatim jika insert metadata gagal.
      await supabase.storage.from(BUCKET_NAME).remove([filePath]);
      throw insertError;
    }

    setMessage("Berhasil! Foto sudah tersimpan di Supabase. ❤️");
    capturedBlob = null;
    previewSection.hidden = true;
    await loadGallery();
  } catch (error) {
    setMessage("Gagal menyimpan: " + error.message, true);
  } finally {
    saveButton.disabled = false;
    saveButton.textContent = "Simpan ke Supabase ↗";
  }
}

async function loadGallery() {
  const gallery = document.getElementById("gallery");
  if (!supabase) {
    gallery.innerHTML = '<p class="empty">Isi konfigurasi Supabase untuk menampilkan galeri cloud.</p>';
    return;
  }
  gallery.innerHTML = '<p class="empty">Memuat foto...</p>';
  const { data, error } = await supabase
    .from(TABLE_NAME)
    .select("file_path, created_at")
    .order("created_at", { ascending: false })
    .limit(30);

  if (error) {
    gallery.innerHTML = `<p class="empty">Galeri gagal dimuat: ${escapeHtml(error.message)}</p>`;
    return;
  }
  if (!data?.length) {
    gallery.innerHTML = '<p class="empty">Belum ada foto tersimpan.</p>';
    return;
  }

  gallery.innerHTML = "";
  for (const item of data) {
    const { data: urlData } = supabase.storage.from(BUCKET_NAME).getPublicUrl(item.file_path);
    const img = document.createElement("img");
    img.src = urlData.publicUrl;
    img.alt = "Foto tersimpan";
    img.loading = "lazy";
    gallery.appendChild(img);
  }
}

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, char => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#039;"
  }[char]));
}

// Initialize app
console.log("Initializing app...");
console.log("Supabase configured:", supabaseConfigured);
console.log("Navigator.mediaDevices available:", !!navigator.mediaDevices);

if (supabase) loadGallery();

// Cleanup on page unload
window.addEventListener("beforeunload", () => {
  if (stream) stream.getTracks().forEach(track => track.stop());
});

// Optional: Auto-start camera on page load (uncomment if needed)
// window.addEventListener("DOMContentLoaded", () => {
//   setTimeout(startCamera, 500);
// });
