export const metadata = {
  title: 'Notes',
  description: 'Markdown notes on AppPaaS',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body style={{ fontFamily: 'system-ui, sans-serif', maxWidth: 720, margin: '2rem auto', padding: '0 1rem', lineHeight: 1.5 }}>
        <header style={{ marginBottom: '1.5rem' }}>
          <a href="/" style={{ textDecoration: 'none', color: 'inherit' }}>
            <h1 style={{ margin: 0 }}>Notes</h1>
          </a>
        </header>
        {children}
      </body>
    </html>
  );
}
