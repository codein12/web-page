import { DataTable } from '../components/DataTable.js'
import { RatesChart } from '../components/RatesChart.js'
import { NewsPanel } from '../components/NewsPanel.js'
import { marketRates } from '../data/mock.js'

export function RatesPage({ navigateTo }) {
  const root = document.createElement('div')
  
  // Header
  const header = document.createElement('div')
  header.className = 'section-header'
  header.innerHTML = `
    <div>
      <div class="section-title">Market Rates</div>
      <div class="section-subtitle">Daily wholesale rates in Sopore Mandi</div>
    </div>
    <div>
      <span class="badge ok">Updated Today</span>
    </div>
  `
  root.appendChild(header)


  // Chart section
  const chartSection = document.createElement('div')
  chartSection.style.cssText = 'margin: 20px 0;'
  chartSection.appendChild(RatesChart({ data: marketRates }))
  root.appendChild(chartSection)

  // Table section
  const tableSection = document.createElement('div')
  tableSection.style.cssText = 'margin: 20px 0;'
  
  const tableHeader = document.createElement('div')
  tableHeader.className = 'section-header'
  tableHeader.innerHTML = `
    <div>
      <div class="section-title">Current Rates</div>
      <div class="section-subtitle">Live market prices</div>
    </div>
    <div></div>
  `
  tableSection.appendChild(tableHeader)

  const columns = [
    { header: 'Product', accessor: 'name' },
    { header: 'Price (₹/kg)', accessor: (r) => `<strong>₹${r.price}</strong>` },
    { header: 'Change', accessor: (r) => `<span class="trend ${r.change >= 0 ? 'up' : 'down'}">${r.change >= 0 ? '+' : ''}${r.change}%</span>` },
    { header: 'Actions', accessor: (r) => `<button class="rate-action" data-product="${r.name}" style="padding: 4px 8px; border-radius: 6px; border: 1px solid #fecba1; background: #fff; color: #0f172a; font-size: 12px; cursor: pointer;">Details</button>` },
  ]
  const table = DataTable({ columns, rows: marketRates })
  
  // Add click handlers for action buttons
  table.addEventListener('click', (e) => {
    if (e.target.classList.contains('rate-action')) {
      const product = e.target.getAttribute('data-product')
      alert(`Viewing detailed analysis for ${product}`)
    }
  })
  
  tableSection.appendChild(table)
  root.appendChild(tableSection)

  // News section
  const newsSection = document.createElement('div')
  newsSection.style.cssText = 'margin: 20px 0;'
  newsSection.appendChild(NewsPanel())
  root.appendChild(newsSection)


  return root
}


