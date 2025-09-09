export function LoginPage({ navigateTo }) {
  const root = document.createElement('div')
  const panel = document.createElement('div')
  panel.className = 'panel'
  panel.innerHTML = `
    <div class="section-header">
      <div>
        <div class="section-title">Customer Login</div>
        <div class="section-subtitle">Sign in to access your account</div>
      </div>
      <div></div>
    </div>
    <form id="login-form">
      <div style="display:grid; gap:12px;">
        <input class="input" type="email" name="email" placeholder="Email" required />
        <input class="input" type="password" name="password" placeholder="Password" required />
        <button type="submit" style="padding:12px 14px; border-radius:12px; border:1px solid #fecba1; background:linear-gradient(180deg,#fff, #fff6ee); color:#0f172a; font-weight:600; cursor:pointer;">Login</button>
        <div id="login-error" style="color:#b91c1c; display:none;">Invalid credentials</div>
      </div>
    </form>
  `
  panel.querySelector('#login-form').addEventListener('submit', async (e) => {
    e.preventDefault()
    const form = e.currentTarget
    const email = form.email.value
    const password = form.password.value
    try {
      const res = await fetch('http://localhost:8000/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password })
      })
      if (!res.ok) throw new Error('Login failed')
      const data = await res.json()
      localStorage.setItem('fm_token', data.access_token)
      navigateTo('/customers')
    } catch (err) {
      const el = panel.querySelector('#login-error')
      el.style.display = 'block'
    }
  })

  root.appendChild(panel)
  return root
}



