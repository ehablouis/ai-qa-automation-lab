import './App.css'

function App() {
  const sections = [
    {
      title: 'Login',
      description: 'Practice authentication test scenarios and user access checks.',
    },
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

      <section className="section-grid" aria-label="Application sections">
        {sections.map((section) => (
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
