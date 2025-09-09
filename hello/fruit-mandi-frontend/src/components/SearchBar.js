export function SearchBar({ navigateTo }) {
  const container = document.createElement('div')
  container.className = 'search-bar-container'
  container.innerHTML = `
    <div class="search-bar">
      <div class="search-input-group">
        <div class="search-icon">🔍</div>
        <input 
          type="text" 
          id="global-search" 
          placeholder="Search rates, vendors, customers, or ask anything..." 
          class="search-input"
        />
        <button id="search-btn" class="search-button">
          <span>Search</span>
          <div class="search-arrow">→</div>
        </button>
      </div>
      <div class="search-suggestions">
        <button class="suggestion-chip" data-query="apple rates">Apple Rates</button>
        <button class="suggestion-chip" data-query="cherry prices">Cherry Prices</button>
        <button class="suggestion-chip" data-query="vendors near me">Vendors</button>
        <button class="suggestion-chip" data-query="wholesale customers">Customers</button>
        <button class="suggestion-chip" data-query="market trends">Market Trends</button>
      </div>
    </div>
  `

  // Add styles
  const style = document.createElement('style')
  style.textContent = `
    .search-bar-container {
      width: 100%; margin: 20px 0; padding: 0 20px;
    }
    
    .search-bar {
      max-width: 800px; margin: 0 auto; position: relative;
    }
    
    .search-input-group {
      display: flex; align-items: center; gap: 0;
      background: white; border: 2px solid #f5ebe1;
      border-radius: 25px; padding: 4px; box-shadow: 0 8px 30px rgba(249, 115, 22, 0.1);
      transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
      position: relative; overflow: hidden;
    }
    
    .search-input-group::before {
      content: ""; position: absolute; inset: 0;
      background: linear-gradient(135deg, rgba(249, 115, 22, 0.05), rgba(251, 146, 60, 0.05));
      opacity: 0; transition: opacity 0.3s ease;
    }
    
    .search-input-group:focus-within::before { opacity: 1; }
    .search-input-group:focus-within {
      border-color: #f97316; box-shadow: 0 12px 40px rgba(249, 115, 22, 0.2);
      transform: translateY(-2px);
    }
    
    .search-icon {
      padding: 0 20px; font-size: 18px; color: #6b7280;
      display: flex; align-items: center; z-index: 1;
    }
    
    .search-input {
      flex: 1; border: none; outline: none; padding: 16px 0;
      font-size: 16px; font-weight: 500; color: #0a0a0a;
      background: transparent; z-index: 1;
    }
    
    .search-input::placeholder {
      color: #9ca3af; font-weight: 400;
    }
    
    .search-button {
      background: linear-gradient(135deg, #f97316, #fb923c);
      color: white; border: none; border-radius: 20px;
      padding: 12px 24px; margin: 4px; cursor: pointer;
      font-weight: 600; font-size: 14px; display: flex;
      align-items: center; gap: 8px; transition: all 0.3s ease;
      position: relative; overflow: hidden; z-index: 1;
    }
    
    .search-button::before {
      content: ""; position: absolute; inset: 0;
      background: linear-gradient(135deg, rgba(255,255,255,0.2), transparent);
      opacity: 0; transition: opacity 0.3s ease;
    }
    
    .search-button:hover::before { opacity: 1; }
    .search-button:hover {
      transform: translateY(-1px); box-shadow: 0 8px 25px rgba(249, 115, 22, 0.4);
    }
    
    .search-arrow {
      font-size: 16px; transition: transform 0.3s ease;
    }
    
    .search-button:hover .search-arrow {
      transform: translateX(3px);
    }
    
    .search-suggestions {
      display: flex; gap: 8px; margin-top: 16px;
      flex-wrap: wrap; justify-content: center;
    }
    
    .suggestion-chip {
      background: rgba(255, 255, 255, 0.8); border: 1px solid #f5ebe1;
      color: #6b7280; padding: 8px 16px; border-radius: 20px;
      font-size: 13px; font-weight: 500; cursor: pointer;
      transition: all 0.3s ease; backdrop-filter: blur(10px);
    }
    
    .suggestion-chip:hover {
      background: linear-gradient(135deg, #f97316, #fb923c);
      color: white; border-color: transparent;
      transform: translateY(-2px); box-shadow: 0 8px 25px rgba(249, 115, 22, 0.3);
    }
    
    @media (max-width: 768px) {
      .search-input-group { flex-direction: column; gap: 12px; padding: 16px; }
      .search-button { width: 100%; justify-content: center; }
      .search-suggestions { justify-content: flex-start; }
    }
  `
  document.head.appendChild(style)

  // Add functionality
  const searchInput = container.querySelector('#global-search')
  const searchBtn = container.querySelector('#search-btn')
  const suggestions = container.querySelectorAll('.suggestion-chip')

  const performSearch = (query) => {
    if (!query.trim()) return
    
    const q = query.toLowerCase()
    if (q.includes('rate') || q.includes('price') || q.includes('apple') || q.includes('cherry') || q.includes('pear')) {
      navigateTo('/rates')
    } else if (q.includes('vendor') || q.includes('trader') || q.includes('supplier')) {
      navigateTo('/vendors')
    } else if (q.includes('customer') || q.includes('buyer') || q.includes('retailer')) {
      navigateTo('/customers')
    } else if (q.includes('business') || q.includes('dashboard')) {
      navigateTo('/business')
    } else {
      // Default to rates for general queries
      navigateTo('/rates')
    }
  }

  searchBtn.addEventListener('click', () => {
    performSearch(searchInput.value)
  })

  searchInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
      performSearch(searchInput.value)
    }
  })

  suggestions.forEach(chip => {
    chip.addEventListener('click', () => {
      const query = chip.getAttribute('data-query')
      searchInput.value = query
      performSearch(query)
    })
  })

  return container
}
