'use client'

export default function GlobalError({
  reset,
}: {
  reset: () => void
}) {
  return (
    <html lang="en">
      <body style={{ margin: 0, background: '#060A14', color: '#fff', fontFamily: 'system-ui' }}>
        <div
          style={{
            minHeight: '100vh',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '24px',
          }}
        >
          <div
            style={{
              maxWidth: 480,
              textAlign: 'center',
              border: '1px solid rgba(255,255,255,0.1)',
              borderRadius: 24,
              padding: 48,
              background: 'rgba(18,26,46,0.8)',
            }}
          >
            <div style={{ fontSize: 48 }}>⚠️</div>
            <h1 style={{ fontSize: 28, margin: '16px 0 8px' }}>Something went wrong</h1>
            <p style={{ color: '#9ca3af' }}>
              We apologize for the inconvenience. Please refresh the page or try again.
            </p>
            <button
              onClick={() => reset()}
              style={{
                marginTop: 24,
                padding: '12px 28px',
                borderRadius: 12,
                border: 'none',
                cursor: 'pointer',
                fontWeight: 600,
                color: '#fff',
                background: 'linear-gradient(120deg, #228B22, #3366FF)',
              }}
            >
              Try again
            </button>
          </div>
        </div>
      </body>
    </html>
  )
}
