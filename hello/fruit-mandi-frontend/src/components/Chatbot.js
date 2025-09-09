export function Chatbot() {
  const container = document.createElement('div')
  container.id = 'chatbot-container'
  container.innerHTML = `
    <div id="chatbot-toggle" style="
      position: fixed; bottom: 20px; right: 20px; z-index: 1000;
      width: 60px; height: 60px; border-radius: 50%;
      background: linear-gradient(135deg, #f97316, #fb923c);
      border: none; cursor: pointer; box-shadow: 0 8px 25px rgba(249, 115, 22, 0.3);
      display: flex; align-items: center; justify-content: center;
      color: white; font-size: 24px; transition: all 0.3s ease;
    ">💬</div>
    
    <div id="chatbot-window" style="
      position: fixed; bottom: 90px; right: 20px; z-index: 1000;
      width: 350px; height: 500px; background: white;
      border-radius: 20px; box-shadow: 0 20px 60px rgba(0, 0, 0, 0.15);
      display: none; flex-direction: column;
      border: 1px solid #f5ebe1;
    ">
      <div style="
        padding: 20px; border-bottom: 1px solid #f5ebe1;
        background: linear-gradient(135deg, #f97316, #fb923c);
        color: white; border-radius: 20px 20px 0 0;
        display: flex; justify-content: space-between; align-items: center;
      ">
        <div>
          <div style="font-weight: 700; font-size: 16px;">Fruit Mandi Assistant</div>
          <div style="font-size: 12px; opacity: 0.9;">Ask about rates, vendors, or market info</div>
        </div>
        <button id="chatbot-close" style="
          background: rgba(255,255,255,0.2); border: none; color: white;
          width: 30px; height: 30px; border-radius: 50%; cursor: pointer;
          display: flex; align-items: center; justify-content: center;
        ">×</button>
      </div>
      
      <div id="chatbot-messages" style="
        flex: 1; padding: 20px; overflow-y: auto;
        display: flex; flex-direction: column; gap: 12px;
      ">
        <div style="
          background: #f8fafc; padding: 12px 16px; border-radius: 16px;
          border: 1px solid #f1f5f9; font-size: 14px; line-height: 1.5;
        ">
          👋 Hi! I'm your Fruit Mandi assistant. Ask me about:
          <br>• Current market rates
          <br>• Vendor information
          <br>• Customer data
          <br>• Market trends
        </div>
      </div>
      
      <div style="padding: 20px; border-top: 1px solid #f5ebe1;">
        <div style="display: flex; gap: 8px;">
          <input id="chatbot-input" type="text" placeholder="Ask about market rates..." style="
            flex: 1; padding: 12px 16px; border: 1px solid #f5ebe1;
            border-radius: 12px; font-size: 14px; outline: none;
          " />
          <button id="chatbot-send" style="
            padding: 12px 16px; background: linear-gradient(135deg, #f97316, #fb923c);
            color: white; border: none; border-radius: 12px; cursor: pointer;
            font-weight: 600; transition: all 0.2s ease;
          ">Send</button>
        </div>
      </div>
    </div>
  `

  // Chatbot functionality
  const toggle = container.querySelector('#chatbot-toggle')
  const window = container.querySelector('#chatbot-window')
  const close = container.querySelector('#chatbot-close')
  const messages = container.querySelector('#chatbot-messages')
  const input = container.querySelector('#chatbot-input')
  const send = container.querySelector('#chatbot-send')

  let isOpen = false

  const toggleChat = () => {
    isOpen = !isOpen
    window.style.display = isOpen ? 'flex' : 'none'
    toggle.style.transform = isOpen ? 'rotate(45deg)' : 'rotate(0deg)'
    if (isOpen) input.focus()
  }

  const addMessage = (text, isUser = false) => {
    const message = document.createElement('div')
    message.style.cssText = `
      background: ${isUser ? 'linear-gradient(135deg, #f97316, #fb923c)' : '#f8fafc'};
      color: ${isUser ? 'white' : '#0a0a0a'};
      padding: 12px 16px; border-radius: 16px;
      border: 1px solid ${isUser ? 'transparent' : '#f1f5f9'};
      font-size: 14px; line-height: 1.5;
      align-self: ${isUser ? 'flex-end' : 'flex-start'};
      max-width: 80%;
    `
    message.textContent = text
    messages.appendChild(message)
    messages.scrollTop = messages.scrollHeight
  }

  const getAIResponse = (userInput) => {
    const input = userInput.toLowerCase()
    
    if (input.includes('rate') || input.includes('price')) {
      return "Current market rates:\n• Apple (Kashmiri): ₹120/kg (+4.5%)\n• Pear: ₹90/kg (-2.1%)\n• Cherry: ₹280/kg (+1.2%)\n• Apricot: ₹160/kg (+0.8%)\n• Almond (Dry): ₹650/kg (-0.5%)"
    } else if (input.includes('vendor') || input.includes('trader')) {
      return "We have 3 active vendors:\n• Sopore Fresh Traders (V-101) - 4.6⭐\n• Kashmir Valley Produce (V-214) - 4.3⭐\n• Wular Agro Exports (V-308) - 4.1⭐\n\nAll are verified and active in the market."
    } else if (input.includes('customer') || input.includes('buyer')) {
      return "Customer overview:\n• North Mart Srinagar (Retail)\n• Baramulla Wholesale Co. (Wholesale)\n• Bandipora Fresh (Retail)\n\nMost customers are in good standing with recent orders."
    } else if (input.includes('trend') || input.includes('market')) {
      return "Market trends:\n• Apple prices are rising due to high demand\n• Pear prices dropped slightly\n• Cherry season is strong with good quality\n• Overall market is stable with moderate activity"
    } else if (input.includes('help') || input.includes('what')) {
      return "I can help you with:\n• Current market rates and price trends\n• Vendor information and ratings\n• Customer data and segments\n• Market analysis and insights\n• General fruit mandi information"
    } else {
      return "I understand you're asking about: '" + userInput + "'\n\nI can help with market rates, vendor info, customer data, or market trends. Could you be more specific about what you'd like to know?"
    }
  }

  const sendMessage = () => {
    const text = input.value.trim()
    if (!text) return

    addMessage(text, true)
    input.value = ''

    // Simulate AI thinking
    setTimeout(() => {
      const response = getAIResponse(text)
      addMessage(response)
    }, 1000)
  }

  toggle.addEventListener('click', toggleChat)
  close.addEventListener('click', toggleChat)
  send.addEventListener('click', sendMessage)
  input.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') sendMessage()
  })

  return container
}
