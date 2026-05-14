# React Power BI Dashboard

Aplikasi React untuk embed dashboard Power BI dengan tampilan modern dan responsive.

## Setup

```bash
npm install
npm run dev
```

## Konfigurasi Power BI

Edit file `src/App.jsx` dan ganti URL embed dengan URL Power BI Anda:

```javascript
const dashboards = [
  {
    id: 1,
    title: 'Sales Overview',
    embedUrl: 'https://app.powerbi.com/reportEmbed?reportId=YOUR_REPORT_ID&groupId=YOUR_GROUP_ID',
  },
]
```

### Cara mendapatkan Embed URL:
1. Buka Power BI Service (app.powerbi.com)
2. Buka report yang ingin di-embed
3. Klik **File** → **Embed report** → **Website or portal**
4. Copy URL yang diberikan

## Deploy ke Vercel

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel
```

Atau hubungkan repository GitHub ke Vercel dashboard untuk auto-deploy.

## Tech Stack

- React 18
- Vite 5
- CSS (no framework, custom styling)
- Vercel (deployment)
