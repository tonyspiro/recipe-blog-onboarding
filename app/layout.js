export const metadata = {
  title: 'Recipe Box',
  description: 'Recipes from the Cosmic onboarding bucket',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body style={{ margin: 0, fontFamily: 'Georgia, serif', background: '#f6f1e7', color: '#1c2430' }}>
        {children}
      </body>
    </html>
  );
}
