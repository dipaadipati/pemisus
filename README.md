# Pemisus — Pemilihan Khusus

Pemisus adalah aplikasi pemilihan khusus berbasis web yang menggunakan library [JokoUI](https://github.com/anfieldlad/JokoUI) untuk komponen reaktif, Tailwind untuk styling, dan CLI **gib run** untuk menjalankan workflow pengembangan.

<img width="1912" height="956" alt="image" src="https://github.com/user-attachments/assets/23eca003-7604-48e8-8c2c-31e32b8cf226" />


---

## Prasyarat
- Node/Bun: Node.js  18+ atau Bun terbaru
- Package manager: npm, bun, yarn, atau pnpm
- Browser modern: mendukung ES Modules

---

## Instalasi
- Clone proyek: 
```bash
git clone https://github.com/dipaadipati/pemisus.git && cd pemisus
```
- Install dependencies (pilih salah satu):
  - npm: `npm install`
  - bun: `bun install`
  - yarn: `yarn install`
  - pnpm: `pnpm install`

---

## Pengembangan
- Jalankan dev server:
  - `[npx|bun|yarn|pnpm] gib run dev`
- Build produksi:
  - `[npx|bun|yarn|pnpm] gib run build`
- Preview produksi (opsional):
  - `[npx|bun|yarn|pnpm] gib run preview`

> Catatan: Perintah di atas mengeksekusi script yang didefinisikan di package.json melalui CLI gib, sehingga sintaks tetap konsisten lintas package manager.

---

## Struktur proyek
```
project/  
 ├─ src/  
 │  ├─ index.html  
 │  ├─ main.js  
 │  ├─ style.css  
 │  ├─ public/  
 │  └─ components/  
 │      └─ MainComponent.js  
 ├─ gib.js  
 ├─ package.json  
 └─ README.md
 ```

- Index & entry: src/index.html memuat aplikasi, src/main.js melakukan mount komponen JokoUI.
- Styling: src/style.css berisi direktif Tailwind.
- Komponen: src/components/MainComponent.js untuk voting dan livechat.

---

## Script package.json
```json
{  
    "scripts": 
    {  
        "dev": "vite",  
        "build": "vite build",  
        "preview": "vite preview"  
    } 
} 
```

- Jalankan dengan **gib**:
```bash
npx gib run dev 
bun gib run dev 
yarn gib run dev 
pnpm gib run dev 
```

---
