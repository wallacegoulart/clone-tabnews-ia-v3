import "./globals.css";

export const metadata = {
  title: "Em construção | TabNews",
  description: "Estamos reconstruindo o TabNews, um lugar para compartilhar conteúdo de valor concreto.",
};

export const viewport = { themeColor: "#f6f4ed" };

export default function RootLayout({ children }) {
  return <html lang="pt-BR"><body>{children}</body></html>;
}
