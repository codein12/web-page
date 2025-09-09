import { DataTable } from '../components/DataTable.js'
import { customers } from '../data/mock.js'

export function CustomersPage({ navigateTo }) {
  const root = document.createElement('div')
  // simple protection
  const token = localStorage.getItem('fm_token')
  if (!token) {
    const msg = document.createElement('div')
    msg.className = 'panel'
    msg.innerHTML = `
      <div class="section-header">
        <div>
          <div class="section-title">Please login to view customers</div>
          <div class="section-subtitle">Sign in to access customer data</div>
        </div>
        <button id="go-login" style="padding: 10px 16px; border-radius: 12px; border: 1px solid #fecba1; background: linear-gradient(180deg, #fff, #fff6ee); color: #0f172a; font-weight: 600; cursor: pointer;">Go to Login</button>
      </div>
    `
    msg.querySelector('#go-login').addEventListener('click', () => navigateTo('/login'))
    root.appendChild(msg)
    return root
  }
  
  const header = document.createElement('div')
  header.className = 'section-header'
  header.innerHTML = `
    <div>
      <div class="section-title">Customers</div>
      <div class="section-subtitle">Retailers and wholesale buyers</div>
    </div>
    <div style="display: flex; gap: 12px; align-items: center;">
      <input class="input" id="customer-search" placeholder="Search customers..." style="width: 250px;" />
      <button id="add-customer" style="padding: 10px 16px; border-radius: 12px; border: 1px solid #fecba1; background: linear-gradient(180deg, #fff, #fff6ee); color: #0f172a; font-weight: 600; cursor: pointer;">Add Customer</button>
      <button id="view-business" style="padding: 10px 16px; border-radius: 12px; border: 1px solid #fecba1; background: linear-gradient(180deg, #fff, #fff6ee); color: #0f172a; font-weight: 600; cursor: pointer;">My Business</button>
    </div>
  `
  root.appendChild(header)

  // Add button functionality
  header.querySelector('#add-customer').addEventListener('click', () => {
    alert('Add Customer functionality would open a form here')
  })
  header.querySelector('#view-business').addEventListener('click', () => navigateTo('/business'))
  
  // Add search functionality
  const searchInput = header.querySelector('#customer-search')
  searchInput.addEventListener('input', (e) => {
    const query = e.target.value.toLowerCase()
    // In a real app, this would filter the table
    console.log('Searching for:', query)
  })

  const columns = [
    { header: 'ID', accessor: 'id' },
    { header: 'Name', accessor: 'name' },
    { header: 'Segment', accessor: 'segment' },
    { header: 'Contact', accessor: 'contact' },
    { header: 'Last Order', accessor: 'lastOrder' },
    { header: 'Health', accessor: (r) => `<span class="badge ${r.status === 'good' ? 'ok' : r.status === 'warn' ? 'warn' : 'bad'}">${r.status}</span>` },
    { header: 'Actions', accessor: (r) => `<button class="customer-action" data-id="${r.id}" style="padding: 4px 8px; border-radius: 6px; border: 1px solid #fecba1; background: #fff; color: #0f172a; font-size: 12px; cursor: pointer;">View Details</button>` },
  ]
  const table = DataTable({ columns, rows: customers })
  
  // Add click handlers for action buttons
  table.addEventListener('click', (e) => {
    if (e.target.classList.contains('customer-action')) {
      const customerId = e.target.getAttribute('data-id')
      alert(`Viewing details for customer ${customerId}`)
    }
  })
  
  root.appendChild(table)
  return root
}


