// ============================================================
// KINOTIMEUZ — SOZLAMALAR
// README.md faylida qadam-baqadam tushuntirilgan.
// ============================================================

// 1) JSONBin.io — kinolar ma'lumoti saqlanadigan umumiy baza
const JSONBIN_BIN_ID = "BU_YERGA_BIN_ID";
const JSONBIN_API_KEY = "BU_YERGA_X_MASTER_KEY";

// 2) ImgBB — poster/fon rasmlarini kompyuterdan yuklash uchun
const IMGBB_API_KEY = "BU_YERGA_IMGBB_KEY";

// 3) Admin panelga kirish parollari — bir nechta odam turlicha parol bilan kira oladi
const ADMIN_PASSWORDS = ["kinotimeuz2026", "yordamchi2026"];

// ============================================================
// Quyisi tayyor kod — o'zgartirish shart emas
// ============================================================
const JSONBIN_URL = `https://api.jsonbin.io/v3/b/${JSONBIN_BIN_ID}`;

async function fetchMovies(){
  const res = await fetch(`${JSONBIN_URL}/latest`, {
    headers: { "X-Master-Key": JSONBIN_API_KEY }
  });
  if (!res.ok) throw new Error("Ma'lumot bazasidan o'qib bo'lmadi (status " + res.status + ")");
  const json = await res.json();
  return (json.record && json.record.movies) || [];
}

async function saveMovies(movies){
  const res = await fetch(JSONBIN_URL, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
      "X-Master-Key": JSONBIN_API_KEY
    },
    body: JSON.stringify({ movies })
  });
  if (!res.ok) throw new Error("Saqlab bo'lmadi (status " + res.status + ")");
  return res.json();
}

async function uploadImageToImgbb(file){
  const base64 = await new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result.split(',')[1]);
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
  const formData = new FormData();
  formData.append('image', base64);
  const res = await fetch(`https://api.imgbb.com/1/upload?key=${IMGBB_API_KEY}`, {
    method: 'POST',
    body: formData
  });
  const json = await res.json();
  if (!json.success) throw new Error("Rasm yuklashda xatolik: " + (json.error?.message || "noma'lum xato"));
  return json.data.url;
}
