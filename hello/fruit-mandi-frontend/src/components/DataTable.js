export function DataTable({ columns, rows }) {
  const tableWrap = document.createElement('div')
  tableWrap.className = 'panel'
  const table = document.createElement('table')
  table.className = 'table'

  const thead = document.createElement('thead')
  const trHead = document.createElement('tr')
  columns.forEach(col => {
    const th = document.createElement('th')
    th.textContent = col.header
    trHead.appendChild(th)
  })
  thead.appendChild(trHead)

  const tbody = document.createElement('tbody')
  rows.forEach(row => {
    const tr = document.createElement('tr')
    columns.forEach(col => {
      const td = document.createElement('td')
      const value = typeof col.accessor === 'function' ? col.accessor(row) : row[col.accessor]
      td.innerHTML = value
      tr.appendChild(td)
    })
    tbody.appendChild(tr)
  })

  table.appendChild(thead)
  table.appendChild(tbody)
  tableWrap.appendChild(table)
  return tableWrap
}



