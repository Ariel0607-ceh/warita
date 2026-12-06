import './globals.css';
export const metadata = { title: 'وريتا', description: 'Warita – berita dalam tulisan Jawi' };
export default function Root({ children }) {
  return (
    <html lang="ms-Arab" dir="rtl">
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover" />
        <link href="https://fonts.googleapis.com/css2?family=Noto+Naskh+Arabic:wght@400;600;700&display=swap" rel="stylesheet" />
      </head>
      <body>{children}</body>
    </html>
  );
}
