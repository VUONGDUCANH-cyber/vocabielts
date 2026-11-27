# MochiIELTS 7.0

Ứng dụng học từ vựng IELTS chạy hoàn toàn trên trình duyệt: 2.075 từ / 5 khóa học, quiz 5 cấp độ, lặp lại ngắt quãng **SM-2**, quét từ vựng trong bài đọc, game bắn từ, AI Tutor và **bảng xếp hạng người học**.

Kiến trúc **local-first**: mọi thao tác ghi vào `localStorage` trước (phản hồi tức thì, chạy offline), sau đó mới đồng bộ Firestore ở nền (debounce 400ms) khi đã đăng nhập.

## Chạy thử

Service Worker (offline + cài PWA) chỉ hoạt động trên `http(s)`, không chạy với `file://`:

```powershell
python -m http.server 8766
# mở http://127.0.0.1:8766/index.html
```

## Deploy & phát hành bản mới (Vercel)

### Cách 1 — Nối GitHub với Vercel (khuyến nghị, tự động)

1. Push code lên GitHub: `git push origin main`.
2. Vercel Dashboard → **Add New → Project → Import** repo `vocabielts` → Framework: **Other** (static, không cần build) → Deploy.
3. Từ đó **mỗi lần push lên `main`, Vercel tự build & deploy production** (1–2 phút). Bạn bè chỉ cần mở lại app.

### Cách 2 — Deploy bằng Vercel CLI (thủ công)

```powershell
npm i -g vercel      # nếu chưa có
vercel --prod        # deploy thư mục hiện tại lên production
```

Mỗi lần sửa code phải chạy lại `vercel --prod` (hoặc dùng cách 1 để tự động).

### Vì sao bạn bè vẫn thấy bản cũ (cache)

Đây là app PWA có Service Worker, nên trình duyệt giữ bản cũ để chạy offline. Dự án đã xử lý sẵn:

| Cơ chế | Tác dụng |
| --- | --- |
| [vercel.json](vercel.json) | `index.html`, `js/*`, `css/*`, `service-worker.js` gửi `Cache-Control: no-cache` → luôn lấy bản mới; `icons/*` cache 1 ngày |
| SW `network-first` | Khi có mạng, file JS/HTML luôn lấy từ server, cache chỉ dùng khi offline |
| Banner "Đã có bản cập nhật mới" | SW mới tải xong sẽ **chờ** (không tự reload giữa phiên học); người dùng bấm **Cập nhật** → reload sang bản mới |
| Tự kiểm tra 30 phút/lần + khi quay lại tab | Tự phát hiện bản mới, hiện banner |
| ⚙️ Cài đặt → **Kiểm tra cập nhật** | Kiểm tra thủ công, báo "đang dùng bản mới nhất" nếu không có gì |
| ⚙️ Cài đặt → **Xoá cache & tải lại** | Cứu hộ khi cache hỏng/kẹt bản cũ |

### Quy trình phát hành 1 bản mới

1. Sửa code.
2. **Tăng version** (để SW nhận là bản mới): `SW_VERSION` trong [service-worker.js](service-worker.js) và `APP_VERSION` trong [js/pwa.js](js/pwa.js) (hiển thị ở ⚙️ Cài đặt).
3. Commit + push → Vercel tự deploy.
4. Bạn bè: mở lại app (hoặc bấm **Cập nhật** ở banner). Trường hợp kẹt: **Ctrl+Shift+R** hoặc ⚙️ → **Xoá cache & tải lại**.

> Lưu ý: người đang dùng **offline** sẽ tiếp tục dùng bản đã cache đến khi có mạng lại — đúng thiết kế offline-first.

## Giao diện

| Khu vực | Nội dung |
| --- | --- |
| Header trái | Logo MochiIELTS (bấm để về Ôn tập) |
| Header giữa | 4 tab: **Ôn tập** · **5 Khóa học** · **Sổ tay của tôi** · **Phòng luyện tập** |
| Header phải | `🔥 {streak} | {today}/{goal}` · **Tài khoản & Đồng bộ** (💾/⏳/🔄/☁️/⚠️ + avatar) · **⚙️ Cài đặt** |
| Phòng luyện tập | 3 sub-tab: 🔍 Quét bài đọc · 🚀 Game Bắn Từ · 🏆 Bảng xếp hạng |

**Settings Drawer** (⚙️) gồm 4 phần:

1. **Học tập & Âm thanh** — mục tiêu ngày (10/15/20/30), Auto-TTS, tốc độ đọc 0.8x–1.2x, hiệu ứng âm thanh.
2. **Trợ lý AI** — `{apiKey, baseUrl, model}` (OpenAI-compatible `/chat/completions`).
3. **Dữ liệu JSON** — Xuất JSON v2 / Khôi phục.
4. **Ứng dụng PWA** — cài app, **Kiểm tra cập nhật** (kèm số phiên bản đang chạy), xoá cache & tải lại.

Mục tiêu ngày hiển thị ở thanh tiến độ trong thẻ "Thời điểm vàng" và ở pill `🔥 streak | today/goal`.

## 1. Cài đặt PWA

- Chrome/Edge: nút **Cài app ra màn hình chính** trong Cài đặt → PWA (hoặc icon cài đặt trên thanh địa chỉ).
- iOS Safari: **Chia sẻ → Thêm vào Màn hình chính**.
- Offline: app shell + Tailwind/Lucide/confetti/fonts được cache.
- Cập nhật: xem mục **Deploy & phát hành bản mới** ở trên (`SW_VERSION` + `APP_VERSION`, banner cập nhật, nút kiểm tra thủ công).

## 2. Firebase: Google Auth + đồng bộ + bảng xếp hạng

> **App đã có sẵn `firebaseConfig` mặc định của dự án `hoc-vocab`** trong [js/firebase-config.js](js/firebase-config.js).
> Config này vốn được thiết kế để công khai ở client; quyền truy cập dữ liệu do **Firestore Security Rules** quyết định. Bạn chỉ cần làm 2 bước 2.2 và 2.4 dưới đây.
> Muốn dùng project Firebase riêng? Dán config khác vào **Tài khoản & Đồng bộ → ⚙️ Cấu hình Firebase** (lưu ở `localStorage`, ghi đè mặc định) hoặc sửa trực tiếp `js/firebase-config.js`.

### 2.1 Đổi / cập nhật config mặc định

1. [Firebase Console](https://console.firebase.google.com) → chọn project → **Project settings → Your apps → Web (</>)** → copy object `firebaseConfig`.
2. Sửa `DEFAULT_FIREBASE_CONFIG` trong [js/firebase-config.js](js/firebase-config.js).
3. Không cần nhập gì trong app: `getCloudConfig()` dùng thứ tự **cấu hình riêng (localStorage) → `__firebase_config` inject → mặc định**.
   Nút **"Dùng mặc định"** trong Account Modal xoá cấu hình riêng để quay lại bản mặc định.

### 2.2 Bật Google Auth

1. **Authentication → Sign-in method**.
2. Bật **Google** (chọn support email) và **Email/Password** (cho đăng nhập/đăng ký bằng email).
3. **Authentication → Settings → Authorized domains** — thêm domain chạy app:
   - Project `hoc-vocab` hiện có: `localhost`, `hoc-vocab.firebaseapp.com`, `hoc-vocab.web.app`, `h-c-vocab.vercel.app`.
   - ⚠️ `127.0.0.1` **không** nằm trong danh sách (chỉ `localhost`) → khi test trên máy, mở `http://localhost:8000`, đừng dùng `http://127.0.0.1:8000`.
   - Thêm domain production thật của bạn (ví dụ `vocabielts.vercel.app`) và mỗi **preview domain** của Vercel nếu muốn đăng nhập trên bản preview (domain preview đổi theo từng deploy).
   - Thiếu bước này, `signInWithPopup`/`signInWithRedirect` sẽ báo `auth/unauthorized-domain`.

### 2.2b Sự cố đăng nhập Google thường gặp

App tự kiểm tra domain hiện tại với danh sách `authorizedDomains` của Firebase và hiện **thẻ hướng dẫn ngay trong Account Modal** (kèm nút Copy domain + link tới Firebase Console), nên chỉ cần làm theo thẻ đó:

| Thông báo trong app | Nguyên nhân | Cách sửa |
| --- | --- | --- |
| 🚫 Domain này chưa được phép đăng nhập Google | Domain đang mở chưa có trong Authorized domains | Thêm domain (nút **Copy**) vào Firebase Console → Authentication → Settings → Authorized domains, đợi ~1 phút |
| 🔒 Google chưa được bật trong Firebase | Provider Google đang tắt | Authentication → Sign-in method → bật **Google** |
| ⚠️ Chưa thể đăng nhập khi mở file trực tiếp | Đang mở `index.html` bằng `file://` | Chạy qua http/https: bản Vercel, hoặc `python -m http.server` rồi vào `http://localhost:8000` |
| ⚠️ Lỗi đồng bộ: Firestore chưa cho phép truy cập | Đăng nhập thành công nhưng chưa deploy Rules | Deploy rules ở mục [2.4](#24-firestore-security-rules) — dữ liệu vẫn lưu trên máy trong lúc chờ |

Nếu đăng nhập Google bị chặn, bạn vẫn dùng được **Email & Mật khẩu** ngay trong Account Modal (không phụ thuộc Authorized domains).

### 2.3 Luồng đăng nhập

- **Guest**: "Tiếp tục với Google" hoặc tab **Đăng nhập / Đăng ký** (email + mật khẩu; đăng ký có thêm `displayName`).
- Google dùng `signInWithPopup`; khi app chạy **standalone (PWA đã cài)** hoặc popup bị chặn, tự chuyển sang `signInWithRedirect` (kết quả được xử lý bằng `getRedirectResult` khi mở lại app).
- Mọi lỗi đăng nhập (`auth/*`) được dịch sang tiếng Việt kèm cách xử lý và **giữ lại trong Account Modal** (không chỉ hiện toast 3 giây), có thêm nút "Đăng nhập bằng chuyển trang" và "Dùng Email & Mật khẩu" để dự phòng.
- **Đã đăng nhập**: sửa `displayName`, "Đồng bộ ngay", "Đăng xuất", avatar + tên hiển thị trên header.

### 2.4 Firestore Security Rules

`/leaderboard/{uid}` cho phép **mọi người đã xác thực đọc** (để xem bảng xếp hạng) và **chỉ chủ sở hữu được ghi**; dữ liệu học tập chỉ chủ sở hữu đọc/ghi:

```
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {

    // Dữ liệu học tập: chỉ chủ sở hữu
    match /artifacts/{appId}/users/{uid}/{document=**} {
      allow read, write: if request.auth != null && request.auth.uid == uid;
    }

    // Bảng xếp hạng: đọc công khai cho người đã đăng nhập, ghi theo uid của chính mình
    match /leaderboard/{uid} {
      allow read: if request.auth != null;
      allow create, update: if request.auth != null && request.auth.uid == uid;
      allow delete: if false;
    }
  }
}
```

> Muốn khách (chưa đăng nhập) cũng xem được bảng xếp hạng? Đổi thành `allow read: if true;` — khi đó bỏ `request.auth != null` ở dòng read.

### 2.5 Dữ liệu được đồng bộ

| Dữ liệu | Đường dẫn |
| --- | --- |
| Tiến trình từng từ (level, `nextReviewAt`, ease, interval, reps, lapses) | `artifacts/mochiielts/users/{uid}/progress/{wordId}` |
| Streak / cài đặt âm thanh | `artifacts/mochiielts/users/{uid}/profile/stats` |
| Từ tự thêm | `artifacts/mochiielts/users/{uid}/customWords/{wordId}` |
| Bảng xếp hạng | `leaderboard/{uid}` |

Merge hai chiều theo `updatedAt` (bản mới hơn thắng), từ thiếu ở một bên sẽ được bổ sung — không ghi đè dữ liệu mới bằng dữ liệu cũ.

## 3. Bảng xếp hạng

```
xp = totalLearned * 10 + masteredCount * 30 + streak * 20
masteredCount = số từ có level >= 4
tier: xp >= 7000 Diamond | >= 3500 Platinum | >= 1500 Gold | >= 500 Silver | còn lại Bronze
```

- Tự động `setDoc(leaderboard/{uid})` (debounce 1.5s) mỗi khi tiến trình/streak thay đổi và người dùng đã đăng nhập.
- Bộ lọc: **Tổng XP** · **Streak** · **Thành thạo** (`orderBy` + `limit(50)`).
- 3 hạng đầu dạng podium, hạng 4–50 dạng danh sách; thanh dính dưới cùng hiển thị hạng của bạn, tier và khoảng cách tới người ngay trên.
- Khách: vẫn thấy bảng xếp hạng công khai (nếu rules cho phép) + thẻ XP ước tính + CTA đăng nhập Google.

## 4. Lặp lại ngắt quãng SM-2

Mỗi từ lưu lịch sử ôn riêng trong `state.progress[wordId]`:

```js
{ level: 1..5, nextReviewAt, nextReview /*alias*/, interval, ease, reps, lapses,
  lastQuality, hibernated, learnedAt, updatedAt }
```

- Chất lượng: đúng ở Cấp 1–2 → 4; đúng ở Cấp 3–5 (gõ từ / điền / đặt câu) → 5; sai → 2.
- Bậc thang: 1 giờ → 1 ngày → 3 ngày → `interval × ease` (≈8, 22, 62…) ngày, tối đa 365 ngày.
- Sai: `reps = 0`, `lapses + 1`, ôn lại sau 10 phút.
- `level` vẫn đổi theo luật quiz: đúng `min(5, level+1)`, sai `level <= 2 ? 1 : level-1`.
- Dữ liệu v1 cũ (`{level, nextReview}`) tự động migrate.

## 5. Quiz 5 cấp độ

| Cấp | Bài tập | Chấm |
| --- | --- | --- |
| L1 | Nhìn từ + IPA, auto-TTS, chọn 1/4 nghĩa | đúng/sai |
| L2 | Ẩn chữ, nghe chọn 1/4 từ (distractor cùng chữ cái đầu/độ dài) | đúng/sai |
| L3 | Gợi ý dạng `b _ _ _ d`, gõ lại từ | khớp chính xác (trim, không phân biệt hoa thường) |
| L4 | Cloze: ví dụ thay từ bằng `______` + `example_vi` | khớp chính xác |
| L5 | Mode A: sắp xếp 4–6 cụm (giữ nguyên từ mục tiêu). Mode B: "Tự đặt câu AI" → LLM trả `{valid, grammarVi, collocationVi, band75Rewrite}`, `valid === true` là đạt | A: so khớp câu; B: AI |

- Phím tắt: `1`–`4` chọn đáp án MCQ, `Enter` nộp / sang câu tiếp.
- Sau khi trả lời luôn hiện thẻ từ đầy đủ (word, IPA, pos, nghĩa, ví dụ + VI, TTS) và nút **✨ Mẹo nhớ AI** (L1–L2, cache theo từ trong `localStorage.mochiielts_ai_cache_v1`).

## Cấu trúc

```
index.html              # UI: header 4 tab, dashboard, sổ tay, practice lab, drawer, modals
vercel.json             # cache headers để bản mới lên ngay sau khi deploy
manifest.json           # PWA
service-worker.js       # offline cache (app shell + CDN)
css/style.css
js/data.js              # 2.075 từ + COURSES_CONFIG
js/srs.js               # state, SM-2, daily goal, localStorage
js/app.js               # dashboard, router tab, phiên học 5 cấp độ, sổ tay
js/game.js              # game bắn từ
js/ai-tutor.js          # AI chấm câu + mẹo nhớ
js/reading-analyzer.js  # quét từ vựng trong bài đọc
js/firebase-config.js   # firebaseConfig MẶC ĐỊNH (project hoc-vocab)
js/cloud-sync.js        # Firebase auth (Google/Email) + merge + account modal
js/ranking.js           # XP, tier, leaderboard, podium
js/settings.js          # settings drawer
js/pwa.js               # service worker, cài đặt, xoá cache
icons/
```
