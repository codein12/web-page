export function ChallanSystem({ userType = 'admin' }) {
  const container = document.createElement('div')
  container.className = 'challan-system'
  container.innerHTML = `
    <div class="challan-header">
      <div class="challan-title">Fruit Sale Management System</div>
      <div class="challan-subtitle">Digital Challan Management for Fruit Mandi Sopore</div>
    </div>

    <div class="challan-tabs">
      <button class="tab-btn active" data-tab="dashboard">Dashboard</button>
      <button class="tab-btn" data-tab="challans">Challans</button>
      <button class="tab-btn" data-tab="customers">Customers</button>
      <button class="tab-btn" data-tab="reports">Reports</button>
    </div>

    <div class="tab-content">
      <!-- Dashboard Tab -->
      <div id="dashboard-tab" class="tab-panel active">
        <div class="dashboard-grid">
          <div class="dashboard-card">
            <div class="card-icon">📊</div>
            <div class="card-content">
              <div class="card-title">Total Sales Today</div>
              <div class="card-value">₹45,230</div>
              <div class="card-change up">+12% from yesterday</div>
            </div>
          </div>
          <div class="dashboard-card">
            <div class="card-icon">📦</div>
            <div class="card-content">
              <div class="card-title">Challans Generated</div>
              <div class="card-value">23</div>
              <div class="card-change up">+3 from yesterday</div>
            </div>
          </div>
          <div class="dashboard-card">
            <div class="card-icon">👥</div>
            <div class="card-content">
              <div class="card-title">Active Customers</div>
              <div class="card-value">47</div>
              <div class="card-change">No change</div>
            </div>
          </div>
          <div class="dashboard-card">
            <div class="card-icon">💰</div>
            <div class="card-content">
              <div class="card-title">Pending Payments</div>
              <div class="card-value">₹12,450</div>
              <div class="card-change down">-5% from last week</div>
            </div>
          </div>
        </div>

        <div class="recent-activity">
          <div class="activity-title">Recent Activity</div>
          <div class="activity-list">
            <div class="activity-item">
              <div class="activity-icon">📝</div>
              <div class="activity-content">
                <div class="activity-text">New challan #CH001 created for North Mart Srinagar</div>
                <div class="activity-time">2 minutes ago</div>
              </div>
            </div>
            <div class="activity-item">
              <div class="activity-icon">💳</div>
              <div class="activity-content">
                <div class="activity-text">Payment received from Baramulla Wholesale Co.</div>
                <div class="activity-time">15 minutes ago</div>
              </div>
            </div>
            <div class="activity-item">
              <div class="activity-icon">👤</div>
              <div class="activity-content">
                <div class="activity-text">New customer registered: Bandipora Fresh</div>
                <div class="activity-time">1 hour ago</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Challans Tab -->
      <div id="challans-tab" class="tab-panel">
        <div class="challan-actions">
          <button class="action-btn primary" id="new-challan-btn">
            <span>+</span> New Challan
          </button>
          <button class="action-btn secondary" id="bulk-import-btn">
            <span>📁</span> Bulk Import
          </button>
        </div>

        <div class="challan-filters">
          <input type="text" placeholder="Search challans..." class="filter-input">
          <select class="filter-select">
            <option>All Status</option>
            <option>Pending</option>
            <option>Paid</option>
            <option>Overdue</option>
          </select>
          <input type="date" class="filter-date">
        </div>

        <div class="challan-list">
          <div class="challan-item">
            <div class="challan-info">
              <div class="challan-number">#CH001</div>
              <div class="challan-customer">North Mart Srinagar</div>
              <div class="challan-date">2024-01-15</div>
            </div>
            <div class="challan-amount">₹12,450</div>
            <div class="challan-status paid">Paid</div>
            <div class="challan-actions">
              <button class="action-btn small">View</button>
              <button class="action-btn small">Edit</button>
              <button class="action-btn small">Print</button>
            </div>
          </div>
          <div class="challan-item">
            <div class="challan-info">
              <div class="challan-number">#CH002</div>
              <div class="challan-customer">Baramulla Wholesale Co.</div>
              <div class="challan-date">2024-01-15</div>
            </div>
            <div class="challan-amount">₹8,750</div>
            <div class="challan-status pending">Pending</div>
            <div class="challan-actions">
              <button class="action-btn small">View</button>
              <button class="action-btn small">Edit</button>
              <button class="action-btn small">Print</button>
            </div>
          </div>
        </div>
      </div>

      <!-- Customers Tab -->
      <div id="customers-tab" class="tab-panel">
        <div class="customer-actions">
          <button class="action-btn primary" id="add-customer-btn">
            <span>+</span> Add Customer
          </button>
        </div>

        <div class="customer-list">
          <div class="customer-item">
            <div class="customer-info">
              <div class="customer-name">North Mart Srinagar</div>
              <div class="customer-contact">+91 90011 22003</div>
              <div class="customer-email">northmart@srinagar.com</div>
            </div>
            <div class="customer-balance">₹2,450</div>
            <div class="customer-status active">Active</div>
            <div class="customer-actions">
              <button class="action-btn small">View</button>
              <button class="action-btn small">Edit</button>
              <button class="action-btn small">Payment</button>
            </div>
          </div>
        </div>
      </div>

      <!-- Reports Tab -->
      <div id="reports-tab" class="tab-panel">
        <div class="report-filters">
          <input type="date" class="filter-date" placeholder="From Date">
          <input type="date" class="filter-date" placeholder="To Date">
          <select class="filter-select">
            <option>All Customers</option>
            <option>North Mart Srinagar</option>
            <option>Baramulla Wholesale Co.</option>
          </select>
          <button class="action-btn primary">Generate Report</button>
        </div>

        <div class="report-options">
          <button class="export-btn">
            <span>📄</span> Export PDF
          </button>
          <button class="export-btn">
            <span>📊</span> Export Excel
          </button>
          <button class="export-btn">
            <span>🖨️</span> Print Report
          </button>
        </div>
      </div>
    </div>
  `

  // Add comprehensive styles
  const style = document.createElement('style')
  style.textContent = `
    .challan-system {
      background: white; border-radius: 20px; padding: 24px;
      border: 1px solid #f5ebe1; box-shadow: 0 12px 40px rgba(0, 0, 0, 0.05);
      margin: 20px 0; position: relative; overflow: hidden;
    }
    
    .challan-system::before {
      content: ""; position: absolute; top: 0; left: 0; right: 0; height: 3px;
      background: linear-gradient(135deg, #f97316, #fb923c, #fbbf24);
    }
    
    .challan-header { margin-bottom: 24px; }
    .challan-title { font-size: 24px; font-weight: 800; color: #0a0a0a; margin-bottom: 4px; }
    .challan-subtitle { font-size: 14px; color: #6b7280; }
    
    .challan-tabs {
      display: flex; gap: 8px; margin-bottom: 24px; border-bottom: 1px solid #f1f5f9;
    }
    
    .tab-btn {
      padding: 12px 20px; border: none; background: transparent; color: #6b7280;
      font-weight: 600; cursor: pointer; border-radius: 8px 8px 0 0;
      transition: all 0.3s ease; position: relative;
    }
    
    .tab-btn.active, .tab-btn:hover {
      color: #f97316; background: #fff8f1;
    }
    
    .tab-btn.active::after {
      content: ""; position: absolute; bottom: -1px; left: 0; right: 0; height: 2px;
      background: #f97316;
    }
    
    .tab-panel { display: none; }
    .tab-panel.active { display: block; }
    
    .dashboard-grid {
      display: grid; grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
      gap: 20px; margin-bottom: 32px;
    }
    
    .dashboard-card {
      display: flex; align-items: center; gap: 16px; padding: 20px;
      background: #f8fafc; border: 1px solid #f1f5f9; border-radius: 12px;
      transition: all 0.3s ease;
    }
    
    .dashboard-card:hover {
      background: #fff8f1; border-color: #fecba1;
      transform: translateY(-2px); box-shadow: 0 8px 25px rgba(249, 115, 22, 0.1);
    }
    
    .card-icon { font-size: 32px; }
    .card-title { font-size: 14px; color: #6b7280; font-weight: 600; margin-bottom: 4px; }
    .card-value { font-size: 24px; font-weight: 800; color: #0a0a0a; margin-bottom: 4px; }
    .card-change { font-size: 12px; font-weight: 600; }
    .card-change.up { color: #16a34a; }
    .card-change.down { color: #dc2626; }
    
    .recent-activity {
      background: #f8fafc; border-radius: 12px; padding: 20px;
    }
    
    .activity-title { font-size: 18px; font-weight: 700; color: #0a0a0a; margin-bottom: 16px; }
    .activity-list { display: flex; flex-direction: column; gap: 12px; }
    
    .activity-item {
      display: flex; align-items: center; gap: 12px; padding: 12px;
      background: white; border-radius: 8px; border: 1px solid #f1f5f9;
    }
    
    .activity-icon { font-size: 20px; }
    .activity-text { font-size: 14px; color: #0a0a0a; font-weight: 500; }
    .activity-time { font-size: 12px; color: #6b7280; }
    
    .challan-actions, .customer-actions {
      display: flex; gap: 12px; margin-bottom: 20px;
    }
    
    .action-btn {
      display: flex; align-items: center; gap: 8px; padding: 12px 20px;
      border: 1px solid #f5ebe1; border-radius: 8px; background: white;
      color: #6b7280; font-weight: 600; cursor: pointer; transition: all 0.3s ease;
    }
    
    .action-btn.primary {
      background: linear-gradient(135deg, #f97316, #fb923c);
      color: white; border-color: transparent;
    }
    
    .action-btn:hover {
      transform: translateY(-2px); box-shadow: 0 8px 25px rgba(249, 115, 22, 0.2);
    }
    
    .action-btn.small {
      padding: 6px 12px; font-size: 12px;
    }
    
    .challan-filters, .report-filters {
      display: flex; gap: 12px; margin-bottom: 20px; flex-wrap: wrap;
    }
    
    .filter-input, .filter-select, .filter-date {
      padding: 10px 12px; border: 1px solid #f5ebe1; border-radius: 8px;
      background: white; color: #0a0a0a; font-size: 14px;
    }
    
    .challan-list, .customer-list {
      display: flex; flex-direction: column; gap: 12px;
    }
    
    .challan-item, .customer-item {
      display: flex; align-items: center; gap: 16px; padding: 16px;
      background: #f8fafc; border: 1px solid #f1f5f9; border-radius: 8px;
      transition: all 0.3s ease;
    }
    
    .challan-item:hover, .customer-item:hover {
      background: #fff8f1; border-color: #fecba1;
    }
    
    .challan-info, .customer-info { flex: 1; }
    .challan-number, .customer-name { font-weight: 700; color: #0a0a0a; margin-bottom: 4px; }
    .challan-customer, .customer-contact { font-size: 14px; color: #6b7280; margin-bottom: 2px; }
    .challan-date, .customer-email { font-size: 12px; color: #9ca3af; }
    
    .challan-amount, .customer-balance { font-size: 18px; font-weight: 700; color: #0a0a0a; }
    
    .challan-status, .customer-status {
      padding: 4px 12px; border-radius: 20px; font-size: 12px; font-weight: 600;
    }
    
    .challan-status.paid, .customer-status.active {
      background: #effcf1; color: #16a34a; border: 1px solid #c7f9cc;
    }
    
    .challan-status.pending {
      background: #fffbeb; color: #b45309; border: 1px solid #fde68a;
    }
    
    .challan-actions, .customer-actions {
      display: flex; gap: 8px;
    }
    
    .report-options {
      display: flex; gap: 12px; margin-top: 20px;
    }
    
    .export-btn {
      display: flex; align-items: center; gap: 8px; padding: 12px 20px;
      background: #f8fafc; border: 1px solid #f1f5f9; border-radius: 8px;
      color: #6b7280; font-weight: 600; cursor: pointer; transition: all 0.3s ease;
    }
    
    .export-btn:hover {
      background: #fff8f1; border-color: #fecba1; color: #f97316;
    }
  `
  document.head.appendChild(style)

  // Add functionality
  const tabs = container.querySelectorAll('.tab-btn')
  const panels = container.querySelectorAll('.tab-panel')

  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      tabs.forEach(t => t.classList.remove('active'))
      panels.forEach(p => p.classList.remove('active'))
      
      tab.classList.add('active')
      const targetPanel = container.querySelector(`#${tab.dataset.tab}-tab`)
      targetPanel.classList.add('active')
    })
  })

  // Add button functionality
  container.querySelector('#new-challan-btn')?.addEventListener('click', () => {
    alert('Opening new challan form...')
  })

  container.querySelector('#add-customer-btn')?.addEventListener('click', () => {
    alert('Opening add customer form...')
  })

  return container
}
