export const metadata = {
  title: "Gestion des candidatures",
  description: "Application de gestion des candidatures",
};

export default function RootLayout({ children }) {
  return (
    <html lang="fr">
      <body
        style={{
          fontFamily: "Arial",
          background: "#f4f6f8",
          padding: "40px",
        }}
      >
        {children}
      </body>
    </html>
  );
}