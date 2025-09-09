export function AboutPage() {
  const root = document.createElement('div')
  const panel = document.createElement('div')
  panel.className = 'panel'
  panel.innerHTML = `
    <div class="section-header">
      <div>
        <div class="section-title">About Fruit Mandi Sopore</div>
        <div class="section-subtitle">Connecting growers, traders, and customers</div>
      </div>
      <div></div>
    </div>
    <p style="color:#9ca3af; line-height:1.7; margin: 0;">
      This is a lightweight single-page application showcasing market rates, vendors, and customers for Sopore's fruit mandi. It uses static files so it can run on any web server or even locally without build tools.
    </p>
  `
  root.appendChild(panel)
  return root
}



