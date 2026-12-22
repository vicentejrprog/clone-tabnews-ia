import "./globals.css";

export const metadata = {
  title: "Eu amo a Sarah",
};

export default function RootLayout({ children }) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}
