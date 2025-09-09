export function Navbar() {
  const nav = document.createElement('nav')
  nav.className = 'navbar'
  nav.innerHTML = `
    <div class="container navbar-inner">
      <a class="brand" href="#/">
        <span class="brand-badge">FM</span>
        <span>Fruit Mandi Sopore</span>
      </a>
      <div class="nav-links">
        <a class="nav-link" data-link href="#/">Home</a>
        <a class="nav-link" data-link href="#/rates">Market Rates</a>
        <a class="nav-link" data-link href="#/vendors">Vendors</a>
        <a class="nav-link" data-link href="#/customers">Customers</a>
        <a class="nav-link" data-link href="#/business">My Business</a>
        <a class="nav-link" data-link href="#/about">About</a>
        <a class="nav-link" data-link href="#/login" id="login-link">Login</a>
        <a class="nav-link" href="#" id="logout-link" style="display:none;">Logout</a>
      </div>
    </div>
  `
  return nav
}

// auth toggle
document.addEventListener('DOMContentLoaded', () => {
  const login = document.getElementById('login-link')
  const logout = document.getElementById('logout-link')
  const token = localStorage.getItem('fm_token')
  if (login && logout) {
    if (token) {
      login.style.display = 'none'
      logout.style.display = 'inline-flex'
      logout.addEventListener('click', (e) => {
        e.preventDefault()
        localStorage.removeItem('fm_token')
        window.location.hash = '/login'
      })
    } else {
      login.style.display = 'inline-flex'
      logout.style.display = 'none'
    }
  }
})


