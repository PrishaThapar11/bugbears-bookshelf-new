'use client';

// Shown only if the root layout itself crashes, so it can't use the site's styles.
export default function GlobalError({ reset }) {
  return (
    <html lang="en">
      <body
        style={{
          margin: 0,
          minHeight: '100vh',
          display: 'grid',
          placeItems: 'center',
          background: '#1a0d14',
          color: '#f3e9dc',
          fontFamily: 'Georgia, serif',
          textAlign: 'center',
          padding: '2rem',
        }}
      >
        <div>
          <h1>Something went wrong</h1>
          <p>The shelf collapsed. Please try again.</p>
          <button type="button" onClick={() => reset()} style={{ padding: '0.6rem 1.2rem' }}>
            Try again
          </button>
        </div>
      </body>
    </html>
  );
}
