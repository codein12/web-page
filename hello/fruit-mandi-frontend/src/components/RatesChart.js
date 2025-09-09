export function RatesChart({ data }) {
  const container = document.createElement('div')
  container.className = 'rates-chart-container'
  container.innerHTML = `
    <div class="chart-header">
      <div class="chart-title">Market Rates Trend</div>
      <div class="chart-subtitle">Price movements over time</div>
    </div>
    <div class="chart-wrapper">
      <canvas id="rates-chart" width="400" height="200"></canvas>
    </div>
    <div class="chart-legend">
      <div class="legend-item">
        <div class="legend-color" style="background: #f97316;"></div>
        <span>Apple (Kashmiri)</span>
      </div>
      <div class="legend-item">
        <div class="legend-color" style="background: #fb923c;"></div>
        <span>Cherry</span>
      </div>
      <div class="legend-item">
        <div class="legend-color" style="background: #fbbf24;"></div>
        <span>Pear</span>
      </div>
    </div>
  `

  // Add styles
  const style = document.createElement('style')
  style.textContent = `
    .rates-chart-container {
      background: white; border-radius: 20px; padding: 24px;
      border: 1px solid #f5ebe1; box-shadow: 0 12px 40px rgba(0, 0, 0, 0.05);
      margin: 20px 0; position: relative; overflow: hidden;
    }
    
    .rates-chart-container::before {
      content: ""; position: absolute; top: 0; left: 0; right: 0; height: 3px;
      background: linear-gradient(135deg, #f97316, #fb923c, #fbbf24);
    }
    
    .chart-header { margin-bottom: 20px; }
    .chart-title { font-size: 20px; font-weight: 700; color: #0a0a0a; margin-bottom: 4px; }
    .chart-subtitle { font-size: 14px; color: #6b7280; }
    
    .chart-wrapper {
      background: #fafafa; border-radius: 12px; padding: 20px;
      margin: 16px 0; position: relative; height: 200px;
    }
    
    .chart-legend {
      display: flex; gap: 20px; flex-wrap: wrap; margin-top: 16px;
    }
    
    .legend-item {
      display: flex; align-items: center; gap: 8px;
      font-size: 13px; color: #6b7280; font-weight: 500;
    }
    
    .legend-color {
      width: 12px; height: 12px; border-radius: 50%;
    }
  `
  document.head.appendChild(style)

  // Simple chart implementation (in a real app, you'd use Chart.js or similar)
  const canvas = container.querySelector('#rates-chart')
  const ctx = canvas.getContext('2d')
  
  // Mock data for the chart
  const chartData = {
    labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
    datasets: [
      { label: 'Apple', data: [110, 115, 120, 118, 125, 120], color: '#f97316' },
      { label: 'Cherry', data: [250, 260, 280, 275, 285, 280], color: '#fb923c' },
      { label: 'Pear', data: [85, 88, 90, 87, 92, 90], color: '#fbbf24' }
    ]
  }

  // Draw simple line chart
  const drawChart = () => {
    const width = canvas.width
    const height = canvas.height
    const padding = 40
    const chartWidth = width - 2 * padding
    const chartHeight = height - 2 * padding

    ctx.clearRect(0, 0, width, height)

    // Draw grid lines
    ctx.strokeStyle = '#e5e7eb'
    ctx.lineWidth = 1
    for (let i = 0; i <= 5; i++) {
      const y = padding + (chartHeight / 5) * i
      ctx.beginPath()
      ctx.moveTo(padding, y)
      ctx.lineTo(width - padding, y)
      ctx.stroke()
    }

    // Draw data lines
    chartData.datasets.forEach((dataset, index) => {
      ctx.strokeStyle = dataset.color
      ctx.lineWidth = 3
      ctx.beginPath()

      dataset.data.forEach((value, i) => {
        const x = padding + (chartWidth / (dataset.data.length - 1)) * i
        const y = padding + chartHeight - (value - 80) / (285 - 80) * chartHeight

        if (i === 0) {
          ctx.moveTo(x, y)
        } else {
          ctx.lineTo(x, y)
        }

        // Draw points
        ctx.fillStyle = dataset.color
        ctx.beginPath()
        ctx.arc(x, y, 4, 0, 2 * Math.PI)
        ctx.fill()
      })

      ctx.stroke()
    })

    // Draw labels
    ctx.fillStyle = '#6b7280'
    ctx.font = '12px Inter'
    ctx.textAlign = 'center'
    chartData.labels.forEach((label, i) => {
      const x = padding + (chartWidth / (chartData.labels.length - 1)) * i
      ctx.fillText(label, x, height - 10)
    })
  }

  // Initialize chart
  setTimeout(drawChart, 100)

  return container
}
