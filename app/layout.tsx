import "./globals.css";

export const metadata = {
  title: "Coach Sportif Pro",
  description: "Coach Sportif Pro - IA d'entraînement sportif",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="fr" suppressHydrationWarning>
      <body className="bg-gray-900 text-white">{children}</body>
    </html>
  );
}