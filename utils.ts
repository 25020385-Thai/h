# Digital Odyssey Portfolio

Portfolio website built with React + Vite + TypeScript + Tailwind CSS.

## 🚀 Deploy lên GitHub Pages

### Bước 1: Tạo repository trên GitHub
1. Vào [github.com](https://github.com) → **New repository**
2. Đặt tên repo (ví dụ: `digital-odyssey-portfolio`)
3. Chọn **Public** → **Create repository**

### Bước 2: Cập nhật tên repo trong vite.config.ts
Mở file `vite.config.ts`, tìm dòng này:
```
const base = process.env.GITHUB_PAGES === 'true' ? '/TEN_REPO_CUA_BAN/' : '/';
```
Thay `TEN_REPO_CUA_BAN` bằng tên repo GitHub của bạn.

Ví dụ nếu repo là `digital-odyssey-portfolio`:
```ts
const base = process.env.GITHUB_PAGES === 'true' ? '/digital-odyssey-portfolio/' : '/';
```

### Bước 3: Push code lên GitHub
```bash
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/USERNAME/TEN_REPO.git
git push -u origin main
```

### Bước 4: Bật GitHub Pages
1. Vào repo → **Settings** → **Pages**
2. Trong **Source**, chọn **GitHub Actions**
3. Lưu lại

### Bước 5: Xem kết quả
GitHub Actions sẽ tự động build và deploy. Sau vài phút, website sẽ có tại:
```
https://USERNAME.github.io/TEN_REPO/
```

---

## 💻 Chạy local

**Yêu cầu:** Node.js 18+

```bash
npm install
npm run dev
```

Mở trình duyệt tại: http://localhost:3000
