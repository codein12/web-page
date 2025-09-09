export function AdvancedRatesChart({ data }) {
  const container = document.createElement('div')
  container.className = 'advanced-chart-container'
  container.innerHTML = `
    <div class="chart-header">
      <div class="chart-title">Live Market Rates</div>
      <div class="chart-subtitle">Real-time price movements</div>
      <div class="chart-controls">
        <button class="chart-btn active" data-period="1d">1D</button>
        <button class="chart-btn" data-period="7d">7D</button>
        <button class="chart-btn" data-period="30d">30D</button>
        <button class="chart-btn" data-period="90d">90D</button>
      </div>
    </div>
    <div class="chart-wrapper">
      <canvas id="advanced-rates-chart" width="800" height="300"></canvas>
    </div>
    <div class="chart-stats">
      <div class="stat-item">
        <div class="stat-label">Highest</div>
        <div class="stat-value">₹285</div>
        <div class="stat-change up">+12%</div>
      </div>
      <div class="stat-item">
        <div class="stat-label">Lowest</div>
        <div class="stat-value">₹85</div>
        <div class="stat-change down">-3%</div>
      </div>
      <div class="stat-item">
        <div class="stat-label">Average</div>
        <div class="stat-value">₹160</div>
        <div class="stat-change up">+5%</div>
      </div>
      <div class="stat-item">
        <div class="stat-label">Volume</div>
        <div class="stat-value">2.4K</div>
        <div class="stat-change up">+18%</div>
      </div>
    </div>
  `

  // Add styles
  const style = document.createElement('style')
  style.textContent = `
    .advanced-chart-container {
      background: white; border-radius: 20px; padding: 24px;
      border: 1px solid #f5ebe1; box-shadow: 0 12px 40px rgba(0, 0, 0, 0.05);
      margin: 20px 0; position: relative; overflow: hidden;
    }
    
    .advanced-chart-container::before {
      content: ""; position: absolute; top: 0; left: 0; right: 0; height: 3px;
      background: linear-gradient(135deg, #f97316, #fb923c, #fbbf24);
    }
    
    .chart-header { margin-bottom: 20px; }
    .chart-title { font-size: 24px; font-weight: 800; color: #0a0a0a; margin-bottom: 4px; }
    .chart-subtitle { font-size: 14px; color: #6b7280; margin-bottom: 16px; }
    
    .chart-controls {
      display: flex; gap: 8px; margin-top: 12px;
    }
    
    .chart-btn {
      padding: 8px 16px; border: 1px solid #f5ebe1; border-radius: 8px;
      background: white; color: #6b7280; font-size: 13px; font-weight: 600;
      cursor: pointer; transition: all 0.3s ease;
    }
    
    .chart-btn.active, .chart-btn:hover {
      background: linear-gradient(135deg, #f97316, #fb923c);
      color: white; border-color: transparent;
    }
    
    .chart-wrapper {
      background: #fafafa; border-radius: 12px; padding: 20px;
      margin: 16px 0; position: relative; height: 300px;
    }
    
    .chart-stats {
      display: grid; grid-template-columns: repeat(auto-fit, minmax(120px, 1fr));
      gap: 16px; margin-top: 20px;
    }
    
    .stat-item {
      text-align: center; padding: 16px; background: #f8fafc;
      border-radius: 12px; border: 1px solid #f1f5f9;
    }
    
    .stat-label { font-size: 12px; color: #6b7280; font-weight: 600; margin-bottom: 4px; }
    .stat-value { font-size: 20px; font-weight: 800; color: #0a0a0a; margin-bottom: 4px; }
    .stat-change { font-size: 12px; font-weight: 600; }
    .stat-change.up { color: #16a34a; }
    .stat-change.down { color: #dc2626; }
  `
  document.head.appendChild(style)

  // Generate realistic chart data
  const generateData = (period) => {
    const now = new Date()
    const data = []
    const hours = period === '1d' ? 24 : period === '7d' ? 168 : period === '30d' ? 720 : 2160
    
    for (let i = hours; i >= 0; i--) {
      const time = new Date(now.getTime() - i * (period === '1d' ? 60 * 60 * 1000 : 60 * 60 * 1000))
      const basePrice = 120 + Math.sin(i * 0.1) * 20 + Math.random() * 10
      data.push({
        time: time,
        price: Math.max(80, basePrice + Math.sin(i * 0.05) * 15),
        volume: Math.random() * 1000 + 500
      })
    }
    return data
  }

  // Draw advanced chart
  const drawAdvancedChart = (period = '1d') => {
    const canvas = container.querySelector('#advanced-rates-chart')
    const ctx = canvas.getContext('2d')
    const data = generateData(period)
    
    const width = canvas.width
    const height = canvas.height
    const padding = 60
    const chartWidth = width - 2 * padding
    const chartHeight = height - 2 * padding

    ctx.clearRect(0, 0, width, height)

    // Draw grid
    ctx.strokeStyle = '#e5e7eb'
    ctx.lineWidth = 1
    for (let i = 0; i <= 5; i++) {
      const y = padding + (chartHeight / 5) * i
      ctx.beginPath()
      ctx.moveTo(padding, y)
      ctx.lineTo(width - padding, y)
      ctx.stroke()
    }

    // Draw price line
    ctx.strokeStyle = '#f97316'
    ctx.lineWidth = 3
    ctx.beginPath()

    const minPrice = Math.min(...data.map(d => d.price))
    const maxPrice = Math.max(...data.map(d => d.price))
    const priceRange = maxPrice - minPrice

    data.forEach((point, i) => {
      const x = padding + (chartWidth / (data.length - 1)) * i
      const y = padding + chartHeight - ((point.price - minPrice) / priceRange) * chartHeight

      if (i === 0) {
        ctx.moveTo(x, y)
      } else {
        ctx.lineTo(x, y)
      }

      // Draw points
      ctx.fillStyle = '#f97316'
      ctx.beginPath()
      ctx.arc(x, y, 3, 0, 2 * Math.PI)
      ctx.fill()
    })

    ctx.stroke()

    // Draw volume bars
    const maxVolume = Math.max(...data.map(d => d.volume))
    data.forEach((point, i) => {
      const x = padding + (chartWidth / (data.length - 1)) * i
      const barHeight = (point.volume / maxVolume) * (chartHeight * 0.3)
      const y = padding + chartHeight - barHeight

      ctx.fillStyle = 'rgba(249, 115, 22, 0.3)'
      ctx.fillRect(x - 2, y, 4, barHeight)
    })

    // Draw labels
    ctx.fillStyle = '#6b7280'
    ctx.font = '12px Inter'
    ctx.textAlign = 'center'
    
    // Y-axis labels
    for (let i = 0; i <= 5; i++) {
      const value = minPrice + (priceRange / 5) * (5 - i)
      const y = padding + (chartHeight / 5) * i
      ctx.fillText(`₹${Math.round(value)}`, padding - 10, y + 4)
    }

    // X-axis labels
    const timeLabels = data.filter((_, i) => i % Math.ceil(data.length / 6) === 0)
    timeLabels.forEach((point, i) => {
      const x = padding + (chartWidth / (data.length - 1)) * (data.indexOf(point))
      const timeStr = point.time.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })
      ctx.fillText(timeStr, x, height - 10)
    })
  }

  // Add period button functionality
  const buttons = container.querySelectorAll('.chart-btn')
  buttons.forEach(btn => {
    btn.addEventListener('click', () => {
      buttons.forEach(b => b.classList.remove('active'))
      btn.classList.add('active')
      drawAdvancedChart(btn.dataset.period)
    })
  })

  // Initialize chart
  setTimeout(() => drawAdvancedChart('1d'), 100)

  return container
}

