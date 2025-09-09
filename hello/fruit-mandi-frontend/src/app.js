import { createRouter, navigateTo } from './router.js'
import { Navbar } from './components/Navbar.js'
import { Footer } from './components/Footer.js'
import { SearchBar } from './components/SearchBar.js'
import { Chatbot } from './components/Chatbot.js'
import { HomePage } from './pages/HomePage.js'
import { RatesPage } from './pages/RatesPage.js'
import { VendorsPage } from './pages/VendorsPage.js'
import { CustomersPage } from './pages/CustomersPage.js'
import { AboutPage } from './pages/AboutPage.js'
import { LoginPage } from './pages/LoginPage.js'
import { MyBusinessPage } from './pages/MyBusinessPage.js'

const routes = [
  { path: '/', component: HomePage },
  { path: '/rates', component: RatesPage },
  { path: '/vendors', component: VendorsPage },
  { path: '/customers', component: CustomersPage },
  { path: '/about', component: AboutPage },
  { path: '/login', component: LoginPage },
  { path: '/business', component: MyBusinessPage },
]

const appRoot = document.getElementById('app')

function renderLayout(pageEl) {
  appRoot.innerHTML = ''

  const navbar = Navbar()
  const main = document.createElement('main')
  main.className = 'container section'
  main.appendChild(pageEl)

  const footer = Footer()
  const chatbot = Chatbot()

  appRoot.appendChild(navbar)
  appRoot.appendChild(main)
  appRoot.appendChild(footer)
  appRoot.appendChild(chatbot)
}

const router = createRouter(routes, (component) => {
  const pageEl = component({ navigateTo })
  renderLayout(pageEl)
})

router.start()


