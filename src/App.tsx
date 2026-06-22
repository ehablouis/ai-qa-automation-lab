import './App.css'

function App() {
  const plannedSections = [
    {
      title: 'Dashboard',
      description: 'Review key QA indicators and application status summaries.',
    },
    {
      title: 'Products',
      description: 'Practice table filtering, search behavior, and product status checks.',
    },
    {
      title: 'Test Reports',
      description: 'Prepare the area for future automation reporting and quality signals.',
    },
  ]

  return (
    <main className="app-shell">
      <section className="hero-section" aria-labelledby="app-title">
        <p className="eyebrow">AI-assisted QA Automation Portfolio</p>
        <h1 id="app-title">QA Practice Dashboard</h1>
        <p className="hero-description">
          A small training app for practicing QA automation workflows with React,
          TypeScript, and later Playwright.
        </p>
      </section>

      <section className="login-section" aria-labelledby="login-title">
        <div className="login-card">
          <div>
            <p className="section-label">Current feature</p>
            <h2 id="login-title">Login Page Skeleton</h2>
            <p className="login-description">
              A static login area prepared for future authentication and
              Playwright test scenarios.
            </p>
          </div>

          <form className="login-form" aria-label="Demo login form">
            <div className="form-field">
              <label htmlFor="email">Email address</label>
              <input
                id="email"
                name="email"
                type="email"
                autoComplete="email"
                placeholder="qa@example.com"
              />
            </div>

            <div className="form-field">
              <label htmlFor="password">Password</label>
              <input
                id="password"
                name="password"
                type="password"
                autoComplete="current-password"
                placeholder="Enter password"
              />
            </div>

            <button type="button">Sign in</button>
          </form>

          <p className="credentials-hint">
            Demo credentials: <strong>qa@example.com</strong> /{' '}
            <strong>demo123</strong>
          </p>
        </div>
      </section>

      <section className="section-grid" aria-label="Planned application sections">
        {plannedSections.map((section) => (
          <article className="section-card" key={section.title}>
            <h2>{section.title}</h2>
            <p>{section.description}</p>
          </article>
        ))}
      </section>
    </main>
  )
}

export default App
