export function NewsPanel() {
  const container = document.createElement('div')
  container.className = 'news-panel-container'
  container.innerHTML = `
    <div class="news-header">
      <div class="news-title">Market News & Updates</div>
      <div class="news-subtitle">Latest rates and incidents</div>
    </div>
    <div class="news-content">
      <div class="news-item featured">
        <div class="news-badge">BREAKING</div>
        <div class="news-text">
          <div class="news-headline">Apple Prices Surge 15% Due to High Demand</div>
          <div class="news-summary">Kashmiri apple prices have reached record highs as export demand increases...</div>
          <div class="news-time">2 hours ago</div>
        </div>
      </div>
      
      <div class="news-item">
        <div class="news-category">RATES</div>
        <div class="news-text">
          <div class="news-headline">Cherry Season Opens with Strong Prices</div>
          <div class="news-summary">Early cherry harvest shows excellent quality, commanding premium rates...</div>
          <div class="news-time">4 hours ago</div>
        </div>
      </div>
      
      <div class="news-item">
        <div class="news-category">INCIDENT</div>
        <div class="news-text">
          <div class="news-headline">Weather Alert: Heavy Rains Expected</div>
          <div class="news-summary">Meteorological department warns of heavy rainfall affecting transport...</div>
          <div class="news-time">6 hours ago</div>
        </div>
      </div>
      
      <div class="news-item">
        <div class="news-category">MARKET</div>
        <div class="news-text">
          <div class="news-headline">New Vendor Registration Opens</div>
          <div class="news-summary">Sopore Mandi announces new vendor registration for 2024 season...</div>
          <div class="news-time">1 day ago</div>
        </div>
      </div>
      
      <div class="news-item">
        <div class="news-category">TRADE</div>
        <div class="news-text">
          <div class="news-headline">Export Orders Increase 25%</div>
          <div class="news-summary">International buyers showing strong interest in Kashmiri fruits...</div>
          <div class="news-time">2 days ago</div>
        </div>
      </div>
    </div>
    <div class="news-footer">
      <button class="news-refresh-btn">Refresh News</button>
      <button class="news-more-btn">View All Updates</button>
    </div>
  `

  // Add styles
  const style = document.createElement('style')
  style.textContent = `
    .news-panel-container {
      background: white; border-radius: 20px; padding: 24px;
      border: 1px solid #f5ebe1; box-shadow: 0 12px 40px rgba(0, 0, 0, 0.05);
      margin: 20px 0; position: relative; overflow: hidden;
    }
    
    .news-panel-container::before {
      content: ""; position: absolute; top: 0; left: 0; right: 0; height: 3px;
      background: linear-gradient(135deg, #f97316, #fb923c, #fbbf24);
    }
    
    .news-header { margin-bottom: 20px; }
    .news-title { font-size: 20px; font-weight: 700; color: #0a0a0a; margin-bottom: 4px; }
    .news-subtitle { font-size: 14px; color: #6b7280; }
    
    .news-content { display: flex; flex-direction: column; gap: 16px; }
    
    .news-item {
      display: flex; gap: 12px; padding: 16px; border-radius: 12px;
      background: #fafafa; border: 1px solid #f1f5f9;
      transition: all 0.3s ease; cursor: pointer; position: relative;
    }
    
    .news-item:hover {
      background: #fff8f1; border-color: #fecba1;
      transform: translateY(-2px); box-shadow: 0 8px 25px rgba(249, 115, 22, 0.1);
    }
    
    .news-item.featured {
      background: linear-gradient(135deg, #fff8f1, #fef3e2);
      border: 2px solid #fecba1; box-shadow: 0 8px 25px rgba(249, 115, 22, 0.15);
    }
    
    .news-badge, .news-category {
      padding: 4px 8px; border-radius: 6px; font-size: 11px;
      font-weight: 700; text-transform: uppercase; letter-spacing: 0.5px;
      white-space: nowrap; height: fit-content;
    }
    
    .news-badge {
      background: linear-gradient(135deg, #dc2626, #ef4444);
      color: white;
    }
    
    .news-category {
      background: #f3f4f6; color: #6b7280;
    }
    
    .news-text { flex: 1; }
    .news-headline {
      font-size: 15px; font-weight: 600; color: #0a0a0a;
      margin-bottom: 6px; line-height: 1.4;
    }
    
    .news-summary {
      font-size: 13px; color: #6b7280; line-height: 1.5;
      margin-bottom: 8px; display: -webkit-box;
      -webkit-line-clamp: 2; -webkit-box-orient: vertical;
      overflow: hidden;
    }
    
    .news-time {
      font-size: 11px; color: #9ca3af; font-weight: 500;
    }
    
    .news-footer {
      display: flex; gap: 12px; margin-top: 20px;
      justify-content: center; flex-wrap: wrap;
    }
    
    .news-refresh-btn, .news-more-btn {
      padding: 10px 20px; border-radius: 12px; border: 1px solid #f5ebe1;
      background: white; color: #6b7280; font-weight: 600;
      font-size: 13px; cursor: pointer; transition: all 0.3s ease;
    }
    
    .news-refresh-btn:hover {
      background: #f8fafc; border-color: #fecba1; color: #f97316;
    }
    
    .news-more-btn {
      background: linear-gradient(135deg, #f97316, #fb923c);
      color: white; border-color: transparent;
    }
    
    .news-more-btn:hover {
      transform: translateY(-2px); box-shadow: 0 8px 25px rgba(249, 115, 22, 0.3);
    }
  `
  document.head.appendChild(style)

  // Add functionality
  const refreshBtn = container.querySelector('.news-refresh-btn')
  const moreBtn = container.querySelector('.news-more-btn')
  const newsItems = container.querySelectorAll('.news-item')

  refreshBtn.addEventListener('click', () => {
    refreshBtn.textContent = 'Refreshing...'
    setTimeout(() => {
      refreshBtn.textContent = 'Refresh News'
      // In a real app, this would fetch new news
    }, 1500)
  })

  moreBtn.addEventListener('click', () => {
    alert('This would open a full news page with all updates')
  })

  newsItems.forEach(item => {
    item.addEventListener('click', () => {
      const headline = item.querySelector('.news-headline').textContent
      alert(`Opening full article: "${headline}"`)
    })
  })

  return container
}
