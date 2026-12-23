'use client';

export default function Error({ reset }) {
  return (
    <div className="has-bg" style={{ '--bg': "url('/images/home.jpg')" }}>
      <section className="container" style={{ textAlign: 'center' }}>
        <h1 className="page-title">Something went wrong</h1>
        <p style={{ color: 'var(--color-cream)', fontSize: '1.2rem', marginBottom: '1.5rem' }}>
          A page fell off the shelf. Please try again.
        </p>
        <button type="button" className="btn" onClick={() => reset()}>
          Try again
        </button>
      </section>
    </div>
  );
}
