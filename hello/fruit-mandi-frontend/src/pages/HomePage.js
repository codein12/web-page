import { RateTicker } from '../components/RateTicker.js'
import { Card } from '../components/Card.js'
import { AdvancedRatesChart } from '../components/AdvancedRatesChart.js'
import { NewsPanel } from '../components/NewsPanel.js'
import { marketRates, vendors, customers } from '../data/mock.js'

export function HomePage({ navigateTo }) {
  const root = document.createElement('div')

  // Ticker
  root.appendChild(RateTicker({ items: marketRates }))

  // Stats
  const grid = document.createElement('div')
  grid.className = 'cards section'

  const totalProducts = marketRates.length
  const totalVendors = vendors.length
  const totalCustomers = customers.length
  const avgPrice = Math.round(marketRates.reduce((a, b) => a + b.price, 0) / totalProducts)

  // Make stats clickable
  const productsCard = Card({ title: `${totalProducts}`, subtitle: 'Listed Products', right: `<span class="badge ok">Live</span>` })
  productsCard.style.cursor = 'pointer'
  productsCard.addEventListener('click', () => navigateTo('/rates'))
  grid.appendChild(productsCard)

  const priceCard = Card({ title: `${avgPrice} ₹/kg`, subtitle: 'Average Price', right: `<span class="trend ${avgPrice > 100 ? 'up' : 'down'}">${avgPrice > 100 ? 'Up' : 'Down'}</span>` })
  priceCard.style.cursor = 'pointer'
  priceCard.addEventListener('click', () => navigateTo('/rates'))
  grid.appendChild(priceCard)

  const vendorsCard = Card({ title: `${totalVendors}`, subtitle: 'Active Vendors', right: `<span class="badge ok">Verified</span>` })
  vendorsCard.style.cursor = 'pointer'
  vendorsCard.addEventListener('click', () => navigateTo('/vendors'))
  grid.appendChild(vendorsCard)

  const customersCard = Card({ title: `${totalCustomers}`, subtitle: 'Customers', right: `<span class="badge">This week</span>` })
  customersCard.style.cursor = 'pointer'
  customersCard.addEventListener('click', () => navigateTo('/customers'))
  grid.appendChild(customersCard)

  root.appendChild(grid)

  // Advanced rates chart
  const chartSection = document.createElement('div')
  chartSection.style.cssText = 'margin: 20px 0;'
  chartSection.appendChild(AdvancedRatesChart({ data: marketRates }))
  root.appendChild(chartSection)

  // News panel
  const newsSection = document.createElement('div')
  newsSection.style.cssText = 'margin: 20px 0;'
  newsSection.appendChild(NewsPanel())
  root.appendChild(newsSection)

  return root
}


