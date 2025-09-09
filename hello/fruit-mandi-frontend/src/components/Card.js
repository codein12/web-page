export function Card({ title, subtitle, right }) {
  const wrap = document.createElement('div')
  wrap.className = 'panel card'
  wrap.innerHTML = `
    <div class="card-inner">
      <div class="stat">
        <div class="stat-label">${subtitle || ''}</div>
        <div class="stat-value">${title || ''}</div>
      </div>
      <div>${right || ''}</div>
    </div>
  `
  return wrap
}



