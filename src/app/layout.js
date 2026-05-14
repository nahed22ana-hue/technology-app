import "./globals.css";

export const metadata = {
  title: "منصة تعلم البرمجة",
  description: "موقع تعليمي لتعلم البرمجة",
};

export default function RootLayout({ children }) {
  return (
    <html lang="ar" dir="rtl">
      <body>{children}</body>
    </html>
  );
}