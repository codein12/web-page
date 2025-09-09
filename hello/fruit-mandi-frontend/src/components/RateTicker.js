export function RateTicker({ items }) {
  const wrap = document.createElement('div')
  wrap.className = 'panel ticker'
  const track = document.createElement('div')
  track.className = 'ticker-track'
  const content = items.map(i => `<span class="ticker-item"><strong>${i.name}</strong> ₹${i.price}/kg</span>`).join('')
  track.innerHTML = content + content
  wrap.appendChild(track)
  return wrap
}



