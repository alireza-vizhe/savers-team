import 'bootstrap/dist/css/bootstrap.min.css';
import './globals.css';

export const metadata = {
  title: 'BSV Group | استودیوی دیجیتال',
  description: 'استودیوی دیجیتال یکپارچه؛ از تولید محتوای بصری تا توسعه محصول و رشد آنلاین.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="fa" dir="rtl">
      <body>{children}</body>
    </html>
  );
}