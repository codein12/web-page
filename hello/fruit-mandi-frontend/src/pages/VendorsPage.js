import { DataTable } from '../components/DataTable.js'
import { vendors } from '../data/mock.js'

export function VendorsPage({ navigateTo }) {
  const root = document.createElement('div')
  const header = document.createElement('div')
  header.className = 'section-header'
  header.innerHTML = `
    <div>
      <div class="section-title">Vendors</div>
      <div class="section-subtitle">Registered traders and exporters</div>
    </div>
    <div style="display: flex; gap: 12px; align-items: center;">
      <input class="input" id="vendor-search" placeholder="Search vendors by name..." style="width: 250px;" />
      <button id="add-vendor" style="padding: 10px 16px; border-radius: 12px; border: 1px solid #fecba1; background: linear-gradient(180deg, #fff, #fff6ee); color: #0f172a; font-weight: 600; cursor: pointer;">Add Vendor</button>
      <button id="view-rates" style="padding: 10px 16px; border-radius: 12px; border: 1px solid #fecba1; background: linear-gradient(180deg, #fff, #fff6ee); color: #0f172a; font-weight: 600; cursor: pointer;">View Rates</button>
    </div>
  `
  root.appendChild(header)

  // Add button functionality
  header.querySelector('#add-vendor').addEventListener('click', () => {
    alert('Add Vendor functionality would open a form here')
  })
  header.querySelector('#view-rates').addEventListener('click', () => navigateTo('/rates'))
  
  // Add search functionality
  const searchInput = header.querySelector('#vendor-search')
  searchInput.addEventListener('input', (e) => {
    const query = e.target.value.toLowerCase()
    // In a real app, this would filter the table
    console.log('Searching for:', query)
  })

  const columns = [
    { header: 'ID', accessor: 'id' },
    { header: 'Name', accessor: 'name' },
    { header: 'Contact', accessor: 'contact' },
    { header: 'Rating', accessor: (r) => `⭐ ${r.rating.toFixed(1)}` },
    { header: 'Items', accessor: (r) => r.items.map(i => `<span class="badge">${i}</span>`).join(' ') },
    { header: 'Status', accessor: (r) => `<span class="badge ${r.status === 'active' ? 'ok' : 'warn'}">${r.status}</span>` },
    { header: 'Actions', accessor: (r) => `<button class="vendor-action" data-id="${r.id}" style="padding: 4px 8px; border-radius: 6px; border: 1px solid #fecba1; background: #fff; color: #0f172a; font-size: 12px; cursor: pointer;">View Details</button>` },
  ]
  const table = DataTable({ columns, rows: vendors })
  
  // Add click handlers for action buttons
  table.addEventListener('click', (e) => {
    if (e.target.classList.contains('vendor-action')) {
      const vendorId = e.target.getAttribute('data-id')
      alert(`Viewing details for vendor ${vendorId}`)
    }
  })
  
  root.appendChild(table)
  return root
}


