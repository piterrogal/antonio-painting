import "./globals.css";

export const metadata = {
  title: "Antonio Painting | Painter in Ennis, Co. Clare",
  description: "Professional painting service in Ennis, Co. Clare."
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
