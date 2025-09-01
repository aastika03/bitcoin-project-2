// Theme Management
function toggleTheme() {
    const body = document.body;
    const themeToggle = document.querySelector('.theme-toggle i');
    
    if (body.getAttribute('data-theme') === 'dark') {
        body.removeAttribute('data-theme');
        if (themeToggle) themeToggle.className = 'fas fa-moon';
        localStorage.setItem('theme', 'light');
    } else {
        body.setAttribute('data-theme', 'dark');
        if (themeToggle) themeToggle.className = 'fas fa-sun';
        localStorage.setItem('theme', 'dark');
    }
}

// Load saved theme
function loadTheme() {
    const savedTheme = localStorage.getItem('theme');
    const themeToggle = document.querySelector('.theme-toggle i');
    
    if (savedTheme === 'dark') {
        document.body.setAttribute('data-theme', 'dark');
        if (themeToggle) themeToggle.className = 'fas fa-sun';
    }
}

// Lightweight Notification System (global)
function ensureNotificationUI() {
    if (document.getElementById('bp-toast-container')) return;
    const container = document.createElement('div');
    container.id = 'bp-toast-container';
    container.style.position = 'fixed';
    container.style.top = '16px';
    container.style.right = '16px';
    container.style.display = 'flex';
    container.style.flexDirection = 'column';
    container.style.gap = '10px';
    container.style.zIndex = '9999';
    document.body.appendChild(container);

    const style = document.createElement('style');
    style.textContent = `
        .bp-toast { min-width: 260px; max-width: 360px; padding: 12px 14px; border-radius: 10px; color: #0b1220; background: #ffffff; box-shadow: 0 10px 25px rgba(0,0,0,0.12); display:flex; gap:10px; align-items:flex-start; animation: bpToastIn 0.25s ease forwards; font-weight: 500; }
        .bp-toast.success { border-left: 6px solid #16a34a; }
        .bp-toast.alert { border-left: 6px solid #dc2626; }
        .bp-toast.info { border-left: 6px solid #3b82f6; }
        .bp-toast .bp-icon { font-size: 18px; line-height: 1; margin-top: 2px; }
        .bp-toast .bp-content { flex:1; }
        .bp-toast .bp-title { font-weight: 700; margin-bottom: 2px; }
        .bp-toast .bp-close { background: transparent; border: none; cursor: pointer; font-size: 16px; padding: 0; color: #64748b; }
        .bp-toast.out { animation: bpToastOut 0.2s ease forwards; }
        @keyframes bpToastIn { from { transform: translateY(-10px); opacity: 0 } to { transform: translateY(0); opacity: 1 } }
        @keyframes bpToastOut { to { transform: translateY(-8px); opacity: 0 } }
    `;
    document.head.appendChild(style);
}

function addNotification(type, title, message) {
    ensureNotificationUI();
    const container = document.getElementById('bp-toast-container');
    if (!container) return;
    const toast = document.createElement('div');
    toast.className = `bp-toast ${type || 'info'}`;
    const icon = type === 'success' ? '✔' : type === 'alert' ? '⚠' : 'ℹ';
    toast.innerHTML = `
        <div class="bp-icon">${icon}</div>
        <div class="bp-content">
            <div class="bp-title">${title || ''}</div>
            <div class="bp-message">${message || ''}</div>
        </div>
        <button class="bp-close" aria-label="Close">×</button>
    `;
    toast.querySelector('.bp-close').addEventListener('click', () => dismiss());
    container.appendChild(toast);
    const dismiss = () => {
        toast.classList.add('out');
        setTimeout(() => toast.remove(), 180);
    };
    setTimeout(dismiss, 4000);
}

// expose globally for all pages
window.addNotification = addNotification;

// Enhanced Modal Management
function showLogin() {
    if (getCurrentUser()) { renderNavForAuth(); return; }
    const modal = document.getElementById('loginModal');
    if (!modal) return;
    modal.style.display = 'flex';
    modal.classList.add('show');
    
    setTimeout(() => {
        const formGroups = modal.querySelectorAll('.form-group');
        formGroups.forEach((group, index) => {
            group.style.animationDelay = `${0.5 + index * 0.1}s`;
        });
    }, 100);
    
    if (window.AOS && AOS.refresh) AOS.refresh();
}

function showSignup() {
    if (getCurrentUser()) {
        clearCurrentUser();
        renderNavForAuth();
    }
    const modal = document.getElementById('signupModal');
    if (!modal) return;
    modal.style.display = 'flex';
    modal.classList.add('show');
    
    setTimeout(() => {
        const formGroups = modal.querySelectorAll('.form-group');
        formGroups.forEach((group, index) => {
            group.style.animationDelay = `${0.5 + index * 0.1}s`;
        });
    }, 100);
    
    if (window.AOS && AOS.refresh) AOS.refresh();
}

function closeModal(modalId) {
    const modal = document.getElementById(modalId);
    if (!modal) return;
    modal.classList.remove('show');
    modal.style.animation = 'modalSlideOut 0.3s ease forwards';
    setTimeout(() => {
        modal.style.display = 'none';
        modal.style.animation = '';
    }, 300);
}

function switchToSignup() {
    if (getCurrentUser()) {
        clearCurrentUser();
        renderNavForAuth();
    }
    closeModal('loginModal');
    setTimeout(() => showSignup(), 350);
}

function switchToLogin() {
    if (getCurrentUser()) { renderNavForAuth(); return; }
    closeModal('signupModal');
    setTimeout(() => showLogin(), 350);
}

// Auth and Settings
function getCurrentUser() {
    try {
        const raw = localStorage.getItem('bp_user');
        return raw ? JSON.parse(raw) : null;
    } catch (_) { return null; }
}

function setCurrentUser(user) {
    localStorage.setItem('bp_user', JSON.stringify(user));
}

function clearCurrentUser() {
    localStorage.removeItem('bp_user');
}

function buildSettingsButton(user) {
    const container = document.createElement('div');
    container.className = 'user-controls';
    const avatarBtn = document.createElement('button');
    avatarBtn.className = 'notification-btn';
    avatarBtn.title = user.name ? `Logged in as ${user.name}` : (user.email || 'Account');
    if (user.avatar) {
        avatarBtn.innerHTML = `<span style="width:28px;height:28px;border-radius:50%;display:inline-block;background-size:cover;background-position:center;background-image:url('${user.avatar}');"></span>`;
    } else {
        const initials = (user.name || user.email || 'U').trim().charAt(0).toUpperCase();
        avatarBtn.innerHTML = `<span style="width:28px;height:28px;border-radius:50%;background:var(--primary-color);color:#fff;display:inline-flex;align-items:center;justify-content:center;font-weight:700;">${initials}</span>`;
    }
    avatarBtn.addEventListener('click', openSettings);
    const gearBtn = document.createElement('button');
    gearBtn.className = 'settings-btn notification-btn';
    gearBtn.title = 'Settings';
    gearBtn.innerHTML = `<i class="fas fa-user-cog"></i>`;
    gearBtn.addEventListener('click', openSettings);
    container.appendChild(avatarBtn);
    container.appendChild(gearBtn);
    return container;
}

function renderNavForAuth() {
    const navActions = document.querySelector('.nav-actions');
    if (!navActions) return;
    const loginBtn = navActions.querySelector('.login-btn');
    const signupBtn = navActions.querySelector('.signup-btn');
    const existingSettings = navActions.querySelector('.settings-btn');

    const user = getCurrentUser();
    if (user) {
        if (loginBtn) loginBtn.style.display = 'none';
        if (signupBtn) signupBtn.style.display = 'none';
        if (!navActions.querySelector('.user-controls')) {
            const controls = buildSettingsButton(user);
            navActions.insertBefore(controls, navActions.firstChild);
        } else {
            // refresh controls with latest user data
            const uc = navActions.querySelector('.user-controls');
            uc.replaceWith(buildSettingsButton(user));
        }
    } else {
        if (loginBtn) loginBtn.style.display = '';
        if (signupBtn) signupBtn.style.display = '';
        if (existingSettings) existingSettings.remove();
        const uc = navActions.querySelector('.user-controls');
        if (uc) uc.remove();
    }
}

// Insert or update Settings modal sections with tabs
function ensureSettingsModal() {
    if (document.getElementById('settingsModal')) return;
    const modal = document.createElement('div');
    modal.className = 'modal';
    modal.id = 'settingsModal';
    modal.innerHTML = `
    <div class="modal-content" data-aos="zoom-in">
        <span class="close" onclick="closeModal('settingsModal')">&times;</span>
        <h2><i class="fas fa-cog"></i> Settings</h2>
        <div class="settings-tabs" style="display:flex;gap:0.5rem;justify-content:center;margin-bottom:1rem;">
            <button class="model-btn active" data-tab="profile">Profile</button>
            <button class="model-btn" data-tab="security">Security</button>
            <button class="model-btn" data-tab="preferences">Preferences</button>
            <button class="model-btn" data-tab="developer">API</button>
            <button class="model-btn" data-tab="danger">Danger</button>
        </div>
        <div class="settings-content">
            <div class="settings-pane" data-pane="profile">
                <div class="auth-form">
                    <div class="form-group">
                        <input type="file" id="settingsAvatar" accept="image/*" style="padding-left:1rem" />
                        <i class="fas fa-image"></i>
                    </div>
                    <div class="form-group">
                        <input type="text" id="settingsName" placeholder="Full Name">
                        <i class="fas fa-user"></i>
                    </div>
                    <div class="form-group">
                        <input type="email" id="settingsEmail" placeholder="Email">
                        <i class="fas fa-envelope"></i>
                    </div>
                    <div class="form-group" style="display:flex;gap:0.75rem;align-items:center;">
                        <i class="fas fa-bell"></i>
                        <label style="min-width: 140px;">Email Alerts</label>
                        <button type="button" class="auth-btn" id="toggleEmailAlerts">Enable / Disable</button>
                    </div>
                    <button type="button" class="auth-btn" id="saveSettingsBtn">Save Profile</button>
                </div>
            </div>
            <div class="settings-pane" data-pane="security" style="display:none;">
                <div class="auth-form">
                    <div class="form-group">
                        <input type="password" id="currentPassword" placeholder="Current Password">
                        <i class="fas fa-lock"></i>
                    </div>
                    <div class="form-group">
                        <input type="password" id="newPassword" placeholder="New Password">
                        <i class="fas fa-lock"></i>
                    </div>
                    <div class="form-group">
                        <input type="password" id="confirmNewPassword" placeholder="Confirm New Password">
                        <i class="fas fa-lock"></i>
                    </div>
                    <div class="form-group" style="display:flex;gap:0.75rem;align-items:center;">
                        <i class="fas fa-shield-alt"></i>
                        <label style="min-width: 140px;">2FA</label>
                        <button type="button" class="auth-btn" id="toggle2faBtn">Enable / Disable</button>
                    </div>
                    <button type="button" class="auth-btn" id="savePasswordBtn">Update Password</button>
                </div>
            </div>
            <div class="settings-pane" data-pane="preferences" style="display:none;">
                <div class="auth-form">
                    <div class="form-group">
                        <input type="text" id="prefCurrency" placeholder="Preferred Currency (USD, EUR, INR)">
                        <i class="fas fa-coins"></i>
                    </div>
                    <div class="form-group">
                        <input type="text" id="prefTimezone" placeholder="Timezone (e.g., UTC, IST)">
                        <i class="fas fa-clock"></i>
                    </div>
                    <div class="form-group">
                        <input type="text" id="prefLanguage" placeholder="Language (en, es, hi)">
                        <i class="fas fa-language"></i>
                    </div>
                    <div class="form-group" style="display:flex;gap:0.75rem;align-items:center;">
                        <i class="fas fa-moon"></i>
                        <label style="min-width: 140px;">Dark Mode</label>
                        <button type="button" class="auth-btn" id="toggleThemeBtn">Toggle Theme</button>
                    </div>
                    <button type="button" class="auth-btn" id="savePrefsBtn">Save Preferences</button>
                    <button type="button" class="auth-btn" id="testNotifBtn" style="margin-top:0.75rem;">Test Notification</button>
                    <button type="button" class="auth-btn" id="logoutBtn" style="margin-top:0.75rem;background:linear-gradient(135deg,#ef4444,#b91c1c);">Logout</button>
                </div>
            </div>
            <div class="settings-pane" data-pane="developer" style="display:none;">
                <div class="auth-form">
                    <div class="form-group">
                        <input type="text" id="apiKey" placeholder="API Key" readonly>
                        <i class="fas fa-key"></i>
                    </div>
                    <button type="button" class="auth-btn" id="genApiKeyBtn">Generate New API Key</button>
                </div>
            </div>
            <div class="settings-pane" data-pane="danger" style="display:none;">
                <div class="auth-form">
                    <p style="text-align:center;color:#ef4444;font-weight:600;margin-bottom:1rem;"><i class="fas fa-exclamation-triangle"></i> Delete Account</p>
                    <button type="button" class="auth-btn" id="deleteAccountBtn" style="background:linear-gradient(135deg,#ef4444,#991b1b);">Delete My Account</button>
                </div>
            </div>
        </div>
    </div>`;
    document.body.appendChild(modal);

    // Tab switching
    modal.querySelectorAll('.settings-tabs .model-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            modal.querySelectorAll('.settings-tabs .model-btn').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            const tab = btn.getAttribute('data-tab');
            modal.querySelectorAll('.settings-pane').forEach(p => {
                p.style.display = p.getAttribute('data-pane') === tab ? '' : 'none';
            });
        });
    });

    // Settings actions
    const toggleThemeBtn = modal.querySelector('#toggleThemeBtn');
    if (toggleThemeBtn) toggleThemeBtn.addEventListener('click', toggleTheme);
    const testNotifBtn = modal.querySelector('#testNotifBtn');
    if (testNotifBtn) testNotifBtn.addEventListener('click', () => {
        if (window.addNotification) {
            window.addNotification('success', 'Notification Enabled', 'You will receive important alerts');
        }
    });
    const saveProfile = modal.querySelector('#saveSettingsBtn');
    if (saveProfile) saveProfile.addEventListener('click', saveSettingsFromModal);
    const savePrefs = modal.querySelector('#savePrefsBtn');
    if (savePrefs) savePrefs.addEventListener('click', savePreferencesFromModal);
    const logoutBtn = modal.querySelector('#logoutBtn');
    if (logoutBtn) logoutBtn.addEventListener('click', () => {
        clearCurrentUser();
        closeModal('settingsModal');
        renderNavForAuth();
        promptLoginIfNeeded(true);
    });
    const savePwd = modal.querySelector('#savePasswordBtn');
    if (savePwd) savePwd.addEventListener('click', updatePasswordFromModal);
    const toggle2fa = modal.querySelector('#toggle2faBtn');
    if (toggle2fa) toggle2fa.addEventListener('click', () => {
        const user = getCurrentUser() || {};
        user.twoFA = !user.twoFA;
        setCurrentUser(user);
        if (window.addNotification) window.addNotification('success', '2FA', user.twoFA ? 'Two-factor enabled' : 'Two-factor disabled');
    });
    const toggleEmailBtn = modal.querySelector('#toggleEmailAlerts');
    if (toggleEmailBtn) toggleEmailBtn.addEventListener('click', () => {
        const user = getCurrentUser() || {};
        user.emailAlerts = !user.emailAlerts;
        setCurrentUser(user);
        if (window.addNotification) window.addNotification('success', 'Email Alerts', user.emailAlerts ? 'Enabled' : 'Disabled');
    });
    const genApi = modal.querySelector('#genApiKeyBtn');
    if (genApi) genApi.addEventListener('click', () => {
        const key = 'bp_' + Math.random().toString(36).slice(2) + Math.random().toString(36).slice(2);
        const user = getCurrentUser() || {};
        user.apiKey = key;
        setCurrentUser(user);
        const apiInput = document.getElementById('apiKey');
        if (apiInput) apiInput.value = key;
        if (window.addNotification) window.addNotification('success', 'API Key Generated', 'Store this key securely');
    });
    const deleteBtn = modal.querySelector('#deleteAccountBtn');
    if (deleteBtn) deleteBtn.addEventListener('click', () => {
        clearCurrentUser();
        closeModal('settingsModal');
        renderNavForAuth();
        if (window.addNotification) window.addNotification('alert', 'Account Deleted', 'Your account data was removed from this device');
        promptLoginIfNeeded(true);
    });
    const avatarInput = modal.querySelector('#settingsAvatar');
    if (avatarInput) avatarInput.addEventListener('change', (e) => {
        const file = e.target.files && e.target.files[0];
        if (!file) return;
        const reader = new FileReader();
        reader.onload = () => {
            const user = getCurrentUser() || {};
            user.avatar = reader.result;
            setCurrentUser(user);
            renderNavForAuth();
            if (window.addNotification) window.addNotification('success', 'Profile Updated', 'Avatar saved');
        };
        reader.readAsDataURL(file);
    });
}

function openSettings() {
    ensureSettingsModal();
    const user = getCurrentUser();
    const name = document.getElementById('settingsName');
    const email = document.getElementById('settingsEmail');
    if (name && email && user) {
        name.value = user.name || '';
        email.value = user.email || '';
    }
    showModal('settingsModal');
}

function showModal(id) {
    const modal = document.getElementById(id);
    if (!modal) return;
    modal.style.display = 'flex';
    modal.classList.add('show');
}

function saveSettingsFromModal() {
    const user = getCurrentUser() || {};
    const name = document.getElementById('settingsName')?.value?.trim();
    const email = document.getElementById('settingsEmail')?.value?.trim();
    if (name) user.name = name;
    if (email) user.email = email;
    setCurrentUser(user);
    if (window.addNotification) {
        window.addNotification('success', 'Settings Saved', 'Your profile settings were updated');
    }
    renderNavForAuth();
}

function updatePasswordFromModal() {
    const current = document.getElementById('currentPassword')?.value || '';
    const next = document.getElementById('newPassword')?.value || '';
    const confirm = document.getElementById('confirmNewPassword')?.value || '';
    if (!next || next.length < 6 || next !== confirm) {
        const elem = document.getElementById('confirmNewPassword');
        if (elem) { elem.style.animation = 'shake 0.5s ease'; setTimeout(() => elem.style.animation = '', 500); }
        if (window.addNotification) window.addNotification('alert', 'Password Error', 'Passwords must match and be at least 6 characters');
        return;
    }
    const user = getCurrentUser() || {};
    user.passwordSet = true; // just a flag, no real auth
    setCurrentUser(user);
    if (window.addNotification) window.addNotification('success', 'Password Updated', 'Your password has been updated');
}

function savePreferencesFromModal() {
    const user = getCurrentUser() || {};
    user.currency = document.getElementById('prefCurrency')?.value || user.currency;
    user.timezone = document.getElementById('prefTimezone')?.value || user.timezone;
    setCurrentUser(user);
    if (window.addNotification) window.addNotification('success', 'Preferences Saved', 'Your preferences were updated');
}

// Strengthen signup with confirm password and animations
function handleAuthFormSubmissions() {
    const loginForm = document.querySelector('#loginModal .auth-form');
    if (loginForm) {
        loginForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const email = loginForm.querySelector('input[type="email"]').value.trim();
            const password = loginForm.querySelector('input[type="password"]').value.trim();
            if (!email || !password) {
                if (window.addNotification) window.addNotification('alert', 'Login Error', 'Please enter email and password');
                else alert('Please enter email and password');
                return;
            }
            setCurrentUser({ email: email, name: email.split('@')[0] });
            closeModal('loginModal');
            renderNavForAuth();
            if (window.addNotification) window.addNotification('success', 'Welcome Back', `Logged in as ${email}`);
            else alert(`Login successful! Logged in as ${email}`);
        });
    }

    const signupForm = document.querySelector('#signupModal .auth-form');
    if (signupForm) {
        // Inject confirm password if not present
        if (!signupForm.querySelector('input[data-confirm]')) {
            const group = document.createElement('div');
            group.className = 'form-group';
            group.innerHTML = `<input type="password" placeholder="Confirm Password" data-confirm><i class="fas fa-lock"></i><button type="button" class="toggle-password">👁</button><div class="form-hint" id="signupConfirmHint"></div>`;
            signupForm.insertBefore(group, signupForm.querySelector('.auth-btn'));
        }
        // Hook toggle button if present
        const toggleBtn = signupForm.querySelector('.form-group .toggle-password');
        if (toggleBtn && toggleBtn.previousElementSibling && toggleBtn.previousElementSibling.tagName === 'INPUT') {
            toggleBtn.addEventListener('click', () => {
                const input = toggleBtn.previousElementSibling;
                input.type = input.type === 'password' ? 'text' : 'password';
            });
        }
        // Live validation
        const pwdInput = signupForm.querySelector('input[type="password"]');
        const confirmInput = signupForm.querySelector('input[data-confirm]');
        const hint = signupForm.querySelector('#signupConfirmHint');
        function validateMatch() {
            const pwd = pwdInput?.value || '';
            const conf = confirmInput?.value || '';
            if (!conf) { hint && (hint.textContent = ''); return; }
            if (pwd.length < 6) {
                if (hint) { hint.textContent = 'Password must be at least 6 characters'; hint.className = 'form-hint error'; }
                pwdInput && pwdInput.classList.add('input-error');
                return;
            }
            if (pwd !== conf) {
                if (hint) { hint.textContent = 'Passwords do not match'; hint.className = 'form-hint error'; }
                confirmInput && confirmInput.classList.add('input-error');
            } else {
                if (hint) { hint.textContent = 'Passwords match'; hint.className = 'form-hint success'; }
                confirmInput && confirmInput.classList.remove('input-error');
                confirmInput && confirmInput.classList.add('input-success');
            }
        }
        if (pwdInput) pwdInput.addEventListener('input', validateMatch);
        if (confirmInput) confirmInput.addEventListener('input', validateMatch);
        signupForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const name = signupForm.querySelector('input[type="text"]').value.trim();
            const email = signupForm.querySelector('input[type="email"]').value.trim();
            const pwd = signupForm.querySelector('input[type="password"]').value.trim();
            const confirm = signupForm.querySelector('input[data-confirm]').value.trim();
            if (!name || !email || !pwd || pwd !== confirm || pwd.length < 6) {
                const c = signupForm.querySelector('input[data-confirm]');
                if (c) { c.style.animation = 'shake 0.5s ease'; setTimeout(() => c.style.animation = '', 500); }
                if (window.addNotification) window.addNotification('alert', 'Signup Error', 'Fill all fields. Passwords must match and be at least 6 characters');
                else alert('Fill all fields. Passwords must match and be at least 6 characters');
                return;
            }
            setCurrentUser({ email: email, name: name });
            closeModal('signupModal');
            renderNavForAuth();
            if (window.addNotification) window.addNotification('success', 'Account Created', `Welcome, ${name}`);
            else alert(`Account created successfully! Welcome, ${name}`);
        });
    }
}

function promptLoginIfNeeded(forceOpen) {
    const user = getCurrentUser();
    if (!user || forceOpen) {
        // Prefer showing login first
        showLogin();
    }
}

// Chatbot Management
let chatExpanded = true;

function toggleChat() {
    const chatBody = document.getElementById('chatbot-body');
    const chatToggle = document.getElementById('chatbot-toggle');
    const chatHeader = document.querySelector('.chatbot-header');
    
    chatExpanded = !chatExpanded;
    
    if (chatExpanded) {
        if (chatBody) chatBody.classList.remove('collapsed');
        if (chatToggle) chatToggle.style.transform = 'rotate(0deg)';
        if (chatHeader) chatHeader.classList.remove('collapsed');
    } else {
        if (chatBody) chatBody.classList.add('collapsed');
        if (chatToggle) chatToggle.style.transform = 'rotate(180deg)';
        if (chatHeader) chatHeader.classList.add('collapsed');
    }
}

function sendMessage() {
    const input = document.getElementById('chat-input');
    const messages = document.getElementById('chat-messages');
    const message = input ? input.value.trim() : '';
    
    if (!message) return;
    
    const userMessage = document.createElement('div');
    userMessage.className = 'user-message';
    userMessage.innerHTML = `
        <div class="message-avatar"><i class="fas fa-user"></i></div>
        <div class="message-content">${message}</div>
    `;
    if (messages) messages.appendChild(userMessage);
    
    if (input) input.value = '';
    
    setTimeout(() => {
        const botMessage = document.createElement('div');
        botMessage.className = 'bot-message';
        botMessage.innerHTML = `
            <div class="message-avatar"><i class="fas fa-robot"></i></div>
            <div class="message-content">${getBotResponse(message)}</div>
        `;
        if (messages) messages.appendChild(botMessage);
    }, 600);
}

// Simple bot response placeholder
function getBotResponse(message) {
    return 'Thanks for your question! I\'ll analyze it and get back to you.';
}

// Chart Animations and Data
function createAnimatedChart(ctx, config) {
    return new Chart(ctx, {
        ...config,
        options: {
            ...config.options,
            animation: {
                duration: 2000,
                easing: 'easeInOutQuart'
            },
            plugins: {
                ...config.options?.plugins,
                legend: {
                    display: true,
                    position: 'top',
                    labels: {
                        usePointStyle: true,
                        padding: 20
                    }
                }
            },
            responsive: true,
            maintainAspectRatio: false
        }
    });
}

// Initialize Charts on Dashboard
function initDashboardCharts() {
    // Price Chart
    const priceCtx = document.getElementById('priceChart');
    if (priceCtx) {
        createAnimatedChart(priceCtx, {
            type: 'line',
            data: {
                labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
                datasets: [{
                    label: 'Bitcoin Price',
                    data: [35000, 42000, 38000, 45000, 41000, 45230],
                    borderColor: '#f7931a',
                    backgroundColor: 'rgba(247, 147, 26, 0.1)',
                    borderWidth: 3,
                    fill: true,
                    tension: 0.4
                }]
            },
            options: {
                scales: {
                    y: {
                        beginAtZero: false,
                        ticks: {
                            callback: function(value) {
                                return '$' + value.toLocaleString();
                            }
                        }
                    }
                }
            }
        });
    }

    // Order Flow Snapshot (side chart)
    const orderFlowCtx = document.getElementById('orderFlowChart');
    if (orderFlowCtx) {
        createAnimatedChart(orderFlowCtx, {
            type: 'line',
            data: {
                labels: Array.from({length: 24}, (_, i) => `${i}:00`),
                datasets: [
                    {
                        label: 'Buy Pressure',
                        data: Array.from({length: 24}, () => 55 + Math.round((Math.random()-0.5)*20)),
                        borderColor: '#22c55e',
                        backgroundColor: 'rgba(34, 197, 94, 0.18)',
                        borderWidth: 3,
                        fill: true,
                        tension: 0.35
                    },
                    {
                        label: 'Sell Pressure',
                        data: Array.from({length: 24}, () => 45 + Math.round((Math.random()-0.5)*20)),
                        borderColor: '#ef4444',
                        backgroundColor: 'rgba(239, 68, 68, 0.12)',
                        borderWidth: 3,
                        fill: true,
                        tension: 0.35
                    }
                ]
            },
            options: {
                plugins: { legend: { position: 'top' } },
                scales: {
                    y: {
                        beginAtZero: true,
                        ticks: { callback: (v) => v + '%' }
                    }
                }
            }
        });
    }

    // Volume Chart
    const volumeCtx = document.getElementById('volumeChart');
    if (volumeCtx) {
        createAnimatedChart(volumeCtx, {
            type: 'bar',
            data: {
                labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
                datasets: [{
                    label: 'Trading Volume',
                    data: [1200, 1900, 800, 1500, 2000, 1100, 1300],
                    backgroundColor: [
                        '#f7931a', '#4a90e2', '#00d4aa', '#28a745', '#ffc107', '#dc3545', '#6f42c1'
                    ],
                    borderRadius: 8
                }]
            },
            options: {
                scales: {
                    y: {
                        beginAtZero: true,
                        ticks: {
                            callback: function(value) {
                                return value + 'M';
                            }
                        }
                    }
                }
            }
        });
    }

    // Distribution Chart
    const distributionCtx = document.getElementById('distributionChart');
    if (distributionCtx) {
        createAnimatedChart(distributionCtx, {
            type: 'doughnut',
            data: {
                labels: ['Bitcoin', 'Ethereum', 'Cardano', 'Solana', 'Others'],
                datasets: [{
                    data: [45, 25, 12, 8, 10],
                    backgroundColor: [
                        '#f7931a', '#627eea', '#0033ad', '#9945ff', '#6c757d'
                    ],
                    borderWidth: 0,
                    hoverOffset: 10
                }]
            },
            options: {
                cutout: '60%',
                plugins: {
                    legend: {
                        position: 'bottom'
                    }
                }
            }
        });
    }

    // Radar Chart
    const radarCtx = document.getElementById('radarChart');
    if (radarCtx) {
        createAnimatedChart(radarCtx, {
            type: 'radar',
            data: {
                labels: ['Volatility', 'Volume', 'Sentiment', 'Technical', 'Fundamental'],
                datasets: [{
                    label: 'Bitcoin Metrics',
                    data: [8, 7, 9, 6, 8],
                    borderColor: '#f7931a',
                    backgroundColor: 'rgba(247, 147, 26, 0.2)',
                    borderWidth: 2,
                    pointBackgroundColor: '#f7931a',
                    pointBorderColor: '#fff',
                    pointRadius: 6
                }]
            },
            options: {
                scales: {
                    r: {
                        beginAtZero: true,
                        max: 10,
                        ticks: {
                            stepSize: 2
                        }
                    }
                }
            }
        });
    }
}

// Price Update Animation
function updateBitcoinPrice() {
    const priceElement = document.getElementById('btc-price');
    if (priceElement) {
        const currentPrice = 45230;
        const variation = (Math.random() - 0.5) * 1000;
        const newPrice = Math.round(currentPrice + variation);
        
        priceElement.style.transform = 'scale(1.1)';
        priceElement.style.color = variation > 0 ? '#28a745' : '#dc3545';
        
        setTimeout(() => {
            priceElement.textContent = '$' + newPrice.toLocaleString();
            priceElement.style.transform = 'scale(1)';
            priceElement.style.color = '';
        }, 200);
    }
}

// Event Listeners
document.addEventListener('DOMContentLoaded', function() {
    // Initialize AOS
    AOS.init({
        duration: 1000,
        once: true,
        offset: 100
    });
    
    // Load theme
    loadTheme();
    
    // Initialize charts
    initDashboardCharts();
    
    // Update price every 10 seconds
    setInterval(updateBitcoinPrice, 10000);
    
    // Chat input enter key
    const chatInput = document.getElementById('chat-input');
    if (chatInput) {
        chatInput.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                sendMessage();
            }
        });
    }
    
    // Close modals on outside click
    document.addEventListener('click', function(e) {
        if (e.target.classList.contains('modal')) {
            e.target.classList.remove('show');
        }
    });
    
    // Auth submissions are handled in handleAuthFormSubmissions()

    // Initialize auth and settings
    renderNavForAuth();
    ensureSettingsModal();
    handleAuthFormSubmissions();
    promptLoginIfNeeded(false);

    // If already authenticated, ensure auth modals are hidden
    if (getCurrentUser()) {
        const loginModal = document.getElementById('loginModal');
        const signupModal = document.getElementById('signupModal');
        if (loginModal) { loginModal.classList.remove('show'); loginModal.style.display = 'none'; }
        if (signupModal) { signupModal.classList.remove('show'); signupModal.style.display = 'none'; }
    }

    // Close modals when clicking outside
    window.addEventListener('click', (event) => {
        const loginModal = document.getElementById('loginModal');
        const signupModal = document.getElementById('signupModal');
        const settingsModal = document.getElementById('settingsModal');
        if (event.target === loginModal) closeModal('loginModal');
        if (event.target === signupModal) closeModal('signupModal');
        if (event.target === settingsModal) closeModal('settingsModal');
    });
});

// Smooth scrolling for navigation
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Add loading states
function showLoading(element) {
    element.innerHTML = '<div class="loading"></div>';
}

function hideLoading(element, content) {
    element.innerHTML = content;
}

// Intersection Observer for animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe chart containers
document.querySelectorAll('.chart-container').forEach(container => {
    container.style.opacity = '0';
    container.style.transform = 'translateY(20px)';
    container.style.transition = 'all 0.6s ease';
    observer.observe(container);
});

// Add hover effects to navigation
document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('mouseenter', function() {
        this.style.transform = 'translateY(-2px)';
    });
    
    link.addEventListener('mouseleave', function() {
        if (!this.classList.contains('active')) {
            this.style.transform = 'translateY(0)';
        }
    });
});

// Add ripple effect to buttons
function createRipple(event) {
    const button = event.currentTarget;
    const circle = document.createElement('span');
    const diameter = Math.max(button.clientWidth, button.clientHeight);
    const radius = diameter / 2;
    
    circle.style.width = circle.style.height = `${diameter}px`;
    circle.style.left = `${event.clientX - button.offsetLeft - radius}px`;
    circle.style.top = `${event.clientY - button.offsetTop - radius}px`;
    circle.classList.add('ripple');
    
    const ripple = button.getElementsByClassName('ripple')[0];
    if (ripple) {
        ripple.remove();
    }
    
    button.appendChild(circle);
}

document.querySelectorAll('button').forEach(button => {
    button.addEventListener('click', createRipple);
});

// Add CSS for ripple effect
const style = document.createElement('style');
style.textContent = `
    .ripple {
        position: absolute;
        border-radius: 50%;
        transform: scale(0);
        animation: ripple 600ms linear;
        background-color: rgba(255, 255, 255, 0.6);
    }
    
    @keyframes ripple {
        to {
            transform: scale(4);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);