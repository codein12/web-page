import { DataTable } from '../components/DataTable.js'
import { customers } from '../data/mock.js'

export function MyBusinessPage({ navigateTo }) {
  const root = document.createElement('div')

  const header = document.createElement('div')
  header.className = 'section-header'
  header.innerHTML = `
    <div>
      <div class="section-title">My Business</div>
      <div class="section-subtitle">Quick view of your customers and recent activity</div>
    </div>
    <div>
      <button id="view-customers" style="padding:12px 14px; border-radius:12px; border:1px solid #fecba1; background:linear-gradient(180deg,#fff,#fff6ee); color:#0f172a; font-weight:600; cursor:pointer;">View Customers</button>
    </div>
  `
  root.appendChild(header)

  header.querySelector('#view-customers').addEventListener('click', () => navigateTo('/customers'))

  // Customers snapshot
  const cols = [
    { header: 'ID', accessor: 'id' },
    { header: 'Name', accessor: 'name' },
    { header: 'Segment', accessor: 'segment' },
    { header: 'Contact', accessor: 'contact' },
    { header: 'Last Order', accessor: 'lastOrder' },
    { header: 'Health', accessor: (r) => `<span class=\"badge ${r.status === 'good' ? 'ok' : r.status === 'warn' ? 'warn' : 'bad'}\">${r.status}</span>` },
  ]
  const table = DataTable({ columns: cols, rows: customers })
  root.appendChild(table)

  return root
}


