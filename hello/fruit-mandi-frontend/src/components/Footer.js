export function Footer() {
  const footer = document.createElement('footer')
  footer.className = 'footer'
  const year = new Date().getFullYear()
  footer.innerHTML = `
    <div class="container footer-inner">
      <span>© ${year} Fruit Mandi Sopore</span>
      <span>Made with ♥ for growers, traders, and customers</span>
    </div>
  `
  return footer
}



