import { useMemo, useState } from 'react'
import './App.css'

const dashboardMetrics = [
  {
    label: 'Quality Score',
    value: '92%',
    description: 'Static quality indicator for future reporting scenarios.',
  },
  {
    label: 'Automated Checks',
    value: '12',
    description: 'Placeholder for later UI and API automation checks.',
  },
  {
    label: 'Open Risks',
    value: '3',
    description: 'Example risk count for future test strategy exercises.',
  },
  {
    label: 'Last Build',
    value: 'Passing',
    description: 'Static build status prepared for CI/CD integration later.',
  },
]

const recentActivities = [
  'Products Table Skeleton implemented',
  'Dashboard Page Skeleton implemented',
  'Login Page Skeleton implemented',
]

const products = [
  {
    name: 'QA Starter Kit',
    category: 'Testing Tools',
    status: 'Active',
    owner: 'QA Team',
    lastChecked: 'Today',
  },
  {
    name: 'Bug Replay Console',
    category: 'Debugging',
    status: 'Draft',
    owner: 'SDET Lab',
    lastChecked: 'Yesterday',
  },
  {
    name: 'Report Builder',
    category: 'Reporting',
    status: 'Review',
    owner: 'Automation',
    lastChecked: '2 days ago',
  },
  {
    name: 'Risk Matrix',
    category: 'Test Strategy',
    status: 'Active',
    owner: 'QA Team',
    lastChecked: 'Last week',
  },
]

const statusOptions = ['All', 'Active', 'Draft', 'Review']

const plannedSections = [
  {
    title: 'Test Reports',
    description: 'Prepare the area for future automation reporting and quality signals.',
  },
]

function App() {
  const [searchTerm, setSearchTerm] = useState('')
  const [statusFilter, setStatusFilter] = useState('All')

  const filteredProducts = useMemo(() => {
    const normalizedSearchTerm = searchTerm.trim().toLowerCase()

    return products.filter((product) => {
      const matchesSearch =
        product.name.toLowerCase().includes(normalizedSearchTerm) ||
        product.category.toLowerCase().includes(normalizedSearchTerm)

      const matchesStatus =
        statusFilter === 'All' || product.status === statusFilter

      return matchesSearch && matchesStatus
    })
  }, [searchTerm, statusFilter])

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

      <section className="dashboard-section" aria-labelledby="dashboard-title">
        <div className="section-header">
          <p className="section-label">Dashboard</p>
          <h2 id="dashboard-title">Dashboard Overview</h2>
          <p>
            Static quality indicators for practicing dashboard-oriented QA review
            and future automation checks.
          </p>
        </div>

        <div className="metric-grid" aria-label="Quality dashboard metrics">
          {dashboardMetrics.map((metric) => (
            <article className="metric-card" key={metric.label}>
              <p className="metric-label">{metric.label}</p>
              <p className="metric-value">{metric.value}</p>
              <p className="metric-description">{metric.description}</p>
            </article>
          ))}
        </div>

        <div className="activity-panel">
          <h3>Recent Activity</h3>
          <ul>
            {recentActivities.map((activity) => (
              <li key={activity}>{activity}</li>
            ))}
          </ul>
        </div>
      </section>

      <section className="products-section" aria-labelledby="products-title">
        <div className="section-header">
          <p className="section-label">Products</p>
          <h2 id="products-title">Products Search and Filter</h2>
          <p>
            A static product table with client-side search and status filtering
            prepared for future Playwright scenarios.
          </p>
        </div>

        <div className="filter-panel" aria-label="Product table filters">
          <div className="filter-field">
            <label htmlFor="product-search">Search products</label>
            <input
              id="product-search"
              name="product-search"
              type="search"
              value={searchTerm}
              onChange={(event) => setSearchTerm(event.target.value)}
              placeholder="Search by product name or category"
            />
          </div>

          <div className="filter-field">
            <label htmlFor="status-filter">Filter by status</label>
            <select
              id="status-filter"
              name="status-filter"
              value={statusFilter}
              onChange={(event) => setStatusFilter(event.target.value)}
            >
              {statusOptions.map((status) => (
                <option value={status} key={status}>
                  {status}
                </option>
              ))}
            </select>
          </div>

          <p className="results-summary" aria-live="polite">
            Showing {filteredProducts.length} of {products.length} products
          </p>
        </div>

        <div className="table-wrapper">
          <table>
            <caption>Static product list for QA practice scenarios</caption>
            <thead>
              <tr>
                <th scope="col">Product name</th>
                <th scope="col">Category</th>
                <th scope="col">Status</th>
                <th scope="col">Owner</th>
                <th scope="col">Last checked</th>
              </tr>
            </thead>
            <tbody>
              {filteredProducts.length > 0 ? (
                filteredProducts.map((product) => (
                  <tr key={product.name}>
                    <th scope="row">{product.name}</th>
                    <td>{product.category}</td>
                    <td>
                      <span className={`status-badge status-${product.status.toLowerCase()}`}>
                        {product.status}
                      </span>
                    </td>
                    <td>{product.owner}</td>
                    <td>{product.lastChecked}</td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td className="empty-state" colSpan={5}>
                    No products match the current search or status filter.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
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
