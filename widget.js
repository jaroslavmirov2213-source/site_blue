// Live Chat Widget Frontend Logic
(function() {
  // Config & State
  let socket = null;
  let visitorId = localStorage.getItem('chat_visitor_id');
  let visitorName = localStorage.getItem('chat_visitor_name') || '';
  let visitorPhone = localStorage.getItem('chat_visitor_phone') || '';
  let unreadCount = 0;
  let isChatOpen = false;

  // Generate a random visitor ID if not present
  if (!visitorId) {
    visitorId = 'visitor_' + Math.random().toString(36).substring(2, 11) + Math.random().toString(36).substring(2, 11);
    localStorage.setItem('chat_visitor_id', visitorId);
  }

  // Inject Widget DOM when document is ready
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initWidget);
  } else {
    initWidget();
  }

  function initWidget() {
    // 1. Create HTML Elements
    const launcherBtn = document.createElement('button');
    launcherBtn.className = 'chat-launcher';
    launcherBtn.id = 'chatLauncher';
    launcherBtn.setAttribute('aria-label', 'SOS Kapcsolatfelvétel');
    launcherBtn.innerHTML = '<span class="sos-text">SOS</span><span class="chat-badge" id="chatUnreadBadge" style="display: none;">0</span>';

    const chatWindow = document.createElement('div');
    chatWindow.className = 'chat-window';
    chatWindow.id = 'chatWindow';
    chatWindow.innerHTML = `
      <!-- Header -->
      <div class="chat-header">
        <div class="chat-header-info">
          <div class="chat-header-avatar">NNI</div>
          <div class="chat-header-text">
            <h3>Ügyelet</h3>
            <div class="chat-header-status">
              <div class="chat-status-dot" id="chatHeaderStatusDot"></div>
              <span id="chatHeaderStatusText">Offline</span>
            </div>
          </div>
        </div>
        <div class="chat-header-actions">
          <button id="chatCloseBtn" aria-label="Bezárás"><i data-lucide="x"></i></button>
        </div>
      </div>

      <!-- Pre-chat Form (Visible if no name/phone in storage) -->
      <div class="chat-preform" id="chatPreform">
        <div class="chat-preform-logo"><i data-lucide="user-check"></i></div>
        <h4>Kapcsolatfelvétel</h4>
        <p>Kérjük, adja meg adatait a csevegés megkezdéséhez, hogy munkatársaink azonosíthassák Önt Telegramon.</p>
        
        <div class="chat-preform-field">
          <label for="chatPreformName">Az Ön neve</label>
          <input type="text" id="chatPreformName" placeholder="pl. Kovács János" required maxlength="30" />
        </div>
        
        <div class="chat-preform-field">
          <label for="chatPreformPhone">Telefonszám</label>
          <input type="tel" id="chatPreformPhone" placeholder="pl. +36 20 123 4567" required />
        </div>
        
        <button class="chat-preform-submit" id="chatPreformSubmitBtn">Csevegés indítása</button>
      </div>

      <!-- Main Chat Area (Hidden initially if no profile details) -->
      <div id="chatMainArea" style="display: none; flex-direction: column; flex: 1; overflow: hidden;">
        <!-- Profile Bar -->
        <div class="chat-profile-bar">
          <span style="overflow: hidden; text-overflow: ellipsis; white-space: nowrap; max-width: 80%;">
            Név: <span class="chat-profile-name" id="chatProfileNameLabel">Betöltés...</span>
          </span>
          <button class="chat-profile-edit-btn" id="chatProfileEditBtn">Módosítás</button>
        </div>

        <!-- Profile Edit Form -->
        <div class="chat-profile-form" id="chatProfileForm">
          <input type="text" class="chat-profile-input" id="chatProfileInput" placeholder="Név..." maxlength="30" />
          <input type="tel" class="chat-profile-input" id="chatProfilePhoneInput" placeholder="Telefonszám..." />
          <button class="chat-profile-submit" id="chatProfileSubmitBtn">Mentés</button>
        </div>

        <!-- Messages Area -->
        <div class="chat-messages" id="chatMessages">
          <div class="chat-system-msg">Üdvözöljük! Kérdezzen bátran, hamarosan válaszolunk Telegramon keresztül.</div>
        </div>

        <!-- Input Bar -->
        <div class="chat-input-area">
          <input type="text" class="chat-input-field" id="chatInputField" placeholder="Kapcsolódás..." autocomplete="off" disabled />
          <button class="chat-send-btn" id="chatSendBtn" aria-label="Küldés" disabled>
            <i data-lucide="send"></i>
          </button>
        </div>
      </div>
    `;

    document.body.appendChild(launcherBtn);
    document.body.appendChild(chatWindow);

    // Render Lucide icons inside the injected DOM
    if (window.lucide) {
      window.lucide.createIcons();
    }

    // 2. DOM Event Listeners
    const launcher = document.getElementById('chatLauncher');
    const closeBtn = document.getElementById('chatCloseBtn');
    const sendBtn = document.getElementById('chatSendBtn');
    const inputField = document.getElementById('chatInputField');
    const editBtn = document.getElementById('chatProfileEditBtn');
    const profileForm = document.getElementById('chatProfileForm');
    const profileInput = document.getElementById('chatProfileInput');
    const profilePhoneInput = document.getElementById('chatProfilePhoneInput');
    const profileSubmit = document.getElementById('chatProfileSubmitBtn');
    const profileNameLabel = document.getElementById('chatProfileNameLabel');

    // Pre-chat Form Elements
    const chatPreform = document.getElementById('chatPreform');
    const chatMainArea = document.getElementById('chatMainArea');
    const preformNameInput = document.getElementById('chatPreformName');
    const preformPhoneInput = document.getElementById('chatPreformPhone');
    const preformSubmitBtn = document.getElementById('chatPreformSubmitBtn');

    // Toggle Chat Window
    launcher.addEventListener('click', () => {
      isChatOpen = !isChatOpen;
      if (isChatOpen) {
        chatWindow.classList.add('open');
        launcher.classList.add('active');
        // Reset unread count
        unreadCount = 0;
        updateUnreadBadge();
        // Focus appropriate input
        const hasProfile = visitorName && visitorPhone;
        if (hasProfile) {
          setTimeout(() => inputField.focus(), 150);
        } else {
          setTimeout(() => preformNameInput.focus(), 150);
        }
        scrollToBottom();
      } else {
        chatWindow.classList.remove('open');
        launcher.classList.remove('active');
      }
    });

    closeBtn.addEventListener('click', () => {
      isChatOpen = false;
      chatWindow.classList.remove('open');
      launcher.classList.remove('active');
    });

    // Check if visitor profile is already filled
    const hasProfile = visitorName && visitorPhone;
    if (hasProfile) {
      chatPreform.style.display = 'none';
      chatMainArea.style.display = 'flex';
      const profileNameLabel = document.getElementById('chatProfileNameLabel');
      if (profileNameLabel) {
        profileNameLabel.textContent = `${visitorName} (${visitorPhone})`;
      }
      connectSocket();
    } else {
      chatPreform.style.display = 'flex';
      chatMainArea.style.display = 'none';
    }

    // Submit Pre-chat Form
    preformSubmitBtn.addEventListener('click', submitPreform);
    preformNameInput.addEventListener('keydown', (e) => { if (e.key === 'Enter') preformPhoneInput.focus(); });
    preformPhoneInput.addEventListener('keydown', (e) => { if (e.key === 'Enter') submitPreform(); });

    function submitPreform() {
      const name = preformNameInput.value.trim();
      const phone = preformPhoneInput.value.trim();

      if (!name || !phone) {
        alert('Kérjük, adja meg a nevét és a telefonszámát a csevegés indításához!');
        return;
      }

      visitorName = name;
      visitorPhone = phone;
      localStorage.setItem('chat_visitor_name', visitorName);
      localStorage.setItem('chat_visitor_phone', visitorPhone);

      const profileNameLabel = document.getElementById('chatProfileNameLabel');
      if (profileNameLabel) {
        profileNameLabel.textContent = `${visitorName} (${visitorPhone})`;
      }

      chatPreform.style.display = 'none';
      chatMainArea.style.display = 'flex';

      connectSocket();
      setTimeout(() => inputField.focus(), 150);
    }

    // Profile Edit events
    editBtn.addEventListener('click', () => {
      profileForm.classList.toggle('open');
      if (profileForm.classList.contains('open')) {
        profileInput.value = visitorName;
        profilePhoneInput.value = visitorPhone;
        profileInput.focus();
      }
    });

    profileSubmit.addEventListener('click', saveProfileDetails);
    profileInput.addEventListener('keydown', (e) => { if (e.key === 'Enter') profilePhoneInput.focus(); });
    profilePhoneInput.addEventListener('keydown', (e) => { if (e.key === 'Enter') saveProfileDetails(); });

    function saveProfileDetails() {
      const newName = profileInput.value.trim();
      const newPhone = profilePhoneInput.value.trim();

      if (newName && newPhone) {
        visitorName = newName;
        visitorPhone = newPhone;
        localStorage.setItem('chat_visitor_name', visitorName);
        localStorage.setItem('chat_visitor_phone', visitorPhone);
        profileNameLabel.textContent = `${visitorName} (${visitorPhone})`;
        profileForm.classList.remove('open');
        
        // Notify socket
        if (socket && socket.connected) {
          socket.emit('update-profile', { visitorId, name: visitorName, phone: visitorPhone });
        }
      } else {
        alert('Kérjük, töltse ki a név és telefonszám mezőket!');
      }
    }

    // Message sending events
    sendBtn.addEventListener('click', sendMessage);
    inputField.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        sendMessage();
        e.preventDefault();
      }
    });

    function sendMessage() {
      const text = inputField.value.trim();
      if (!text) return;

      // Render locally first
      appendMessage('visitor', text, Date.now());

      // Send via socket
      if (socket && socket.connected) {
        socket.emit('send-message', { visitorId, text });
      } else {
        appendMessage('system', 'Hiba: Nem sikerült elküldeni az üzenetet (offline).', Date.now());
      }

      inputField.value = '';
      scrollToBottom();
    }
  }

  async function connectSocket() {
    if (typeof io === 'undefined') {
      console.warn('Socket.io client not loaded yet.');
      return;
    }

    if (socket && socket.connected) return;

    let backendUrl = "http://localhost:3000";
    try {
      const response = await fetch('/api/state/backend_url?t=' + Date.now());
      if (response.ok) {
        const data = await response.json();
        if (data && data.url) {
          backendUrl = data.url;
          console.log('Using backend URL from config:', backendUrl);
        }
      }
    } catch (e) {
      console.warn('Failed to fetch remote backend URL, using fallback:', e);
    }

    socket = io(backendUrl, { transports: ["websocket"] });

    const statusDot = document.getElementById('statusDot');
    const statusText = document.getElementById('statusText');
    const botBadge = document.getElementById('botBadge');
    const headerStatusDot = document.getElementById('chatHeaderStatusDot');
    const headerStatusText = document.getElementById('chatHeaderStatusText');

    socket.on('connect', () => {
      console.log('Connected to socket server');
      
      if (statusDot) {
        statusDot.className = 'status-dot active';
        statusText.textContent = 'Kapcsolódva a helyi szerverhez.';
      }

      // Initialize session on server with profile details
      socket.emit('init-session', {
        visitorId,
        name: visitorName,
        phone: visitorPhone
      });
    });

    socket.on('disconnect', () => {
      console.log('Disconnected from socket server');
      if (statusDot) {
        statusDot.className = 'status-dot';
        statusText.textContent = 'Kapcsolat megszakadt. Újracsatlakozás...';
      }
      if (headerStatusDot) {
        headerStatusDot.className = 'chat-status-dot';
        headerStatusText.textContent = 'Offline';
      }
      const inputField = document.getElementById('chatInputField');
      const sendBtn = document.getElementById('chatSendBtn');
      if (inputField) {
        inputField.disabled = true;
        inputField.placeholder = "Kapcsolat megszakadt. Újracsatlakozás...";
      }
      if (sendBtn) {
        sendBtn.disabled = true;
      }
    });

    socket.on('session-ready', ({ name, phone, messages, botActive }) => {
      visitorName = name;
      visitorPhone = phone;
      localStorage.setItem('chat_visitor_name', visitorName);
      localStorage.setItem('chat_visitor_phone', visitorPhone);
      
      const profileNameLabel = document.getElementById('chatProfileNameLabel');
      if (profileNameLabel) {
        profileNameLabel.textContent = `${visitorName} (${visitorPhone})`;
      }

      if (botBadge) {
        if (botActive) {
          botBadge.className = 'badge active';
          botBadge.textContent = 'Telegram Bot: Aktív';
        } else {
          botBadge.className = 'badge warning';
          botBadge.textContent = 'Telegram Bot: Konfiguráció szükséges';
        }
      }

      if (headerStatusDot) {
        headerStatusDot.className = botActive ? 'chat-status-dot online' : 'chat-status-dot';
        headerStatusText.textContent = botActive ? 'Online' : 'Telegram Bot Inaktív';
      }

      // Enable input elements
      const inputField = document.getElementById('chatInputField');
      const sendBtn = document.getElementById('chatSendBtn');
      if (inputField) {
        inputField.disabled = false;
        inputField.placeholder = "Írjon üzenetet...";
        setTimeout(() => inputField.focus(), 150);
      }
      if (sendBtn) {
        sendBtn.disabled = false;
      }

      // Load history
      const messagesContainer = document.getElementById('chatMessages');
      const firstChild = messagesContainer.firstElementChild;
      messagesContainer.innerHTML = '';
      if (firstChild) messagesContainer.appendChild(firstChild);

      messages.forEach(msg => {
        appendMessage(msg.sender, msg.text, msg.timestamp, false);
      });
      
      scrollToBottom();
    });

    socket.on('receive-message', ({ sender, text, timestamp }) => {
      appendMessage(sender, text, timestamp);
      scrollToBottom();

      if (!isChatOpen) {
        unreadCount++;
        updateUnreadBadge();
        
        try {
          const audioCtx = new (window.AudioContext || window.webkitAudioContext)();
          const osc = audioCtx.createOscillator();
          const gain = audioCtx.createGain();
          osc.connect(gain);
          gain.connect(audioCtx.destination);
          osc.frequency.setValueAtTime(600, audioCtx.currentTime);
          gain.gain.setValueAtTime(0.05, audioCtx.currentTime);
          osc.start();
          osc.stop(audioCtx.currentTime + 0.08);
        } catch(e) {}
      }
    });
  }

  function appendMessage(sender, text, timestamp, animate = true) {
    const container = document.getElementById('chatMessages');
    if (!container) return;

    const formattedTime = new Date(timestamp).toLocaleTimeString('hu-HU', {
      hour: '2-digit',
      minute: '2-digit'
    });

    if (sender === 'system') {
      const msgEl = document.createElement('div');
      msgEl.className = 'chat-system-msg';
      msgEl.textContent = text;
      container.appendChild(msgEl);
      return;
    }

    const wrapper = document.createElement('div');
    wrapper.className = `chat-msg-wrapper ${sender === 'visitor' ? 'visitor' : 'operator'}`;
    if (!animate) wrapper.style.animation = 'none';

    wrapper.innerHTML = `
      <div class="chat-bubble">
        ${escapeHtml(text)}
      </div>
      <div class="chat-msg-meta">
        ${sender === 'visitor' ? 'Ön' : 'Ügyfélszolgálat'} • ${formattedTime}
      </div>
    `;

    container.appendChild(wrapper);
  }

  function updateUnreadBadge() {
    const badge = document.getElementById('chatUnreadBadge');
    if (!badge) return;

    if (unreadCount > 0) {
      badge.textContent = unreadCount;
      badge.style.display = 'flex';
    } else {
      badge.style.display = 'none';
    }
  }

  function scrollToBottom() {
    const container = document.getElementById('chatMessages');
    if (container) {
      container.scrollTop = container.scrollHeight;
    }
  }

  function escapeHtml(str) {
    const div = document.createElement('div');
    div.appendChild(document.createTextNode(str));
    return div.innerHTML;
  }
})();
