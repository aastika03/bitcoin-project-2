// Global variables
let currentModel = 'ensemble';
let notifications = [];
let priceAlerts = [];
let charts = {};

// Model configurations
const modelConfigs = {
    ensemble: {
        name: 'Ensemble Model',
        description: 'Combined predictions from multiple models for enhanced accuracy',
        color: '#6366f1',
        predictions: [45230, 46850, 47200, 48200, 50100, 52100],
        confidence: [48000, 49500, 52000, 55000, 58000],
        lowerConfidence: [45700, 44900, 44400, 45200, 46200]
    },
    lstm: {
        name: 'LSTM Neural Network',
        description: 'Deep learning model using Long Short-Term Memory networks',
        color: '#8b5cf6',
        predictions: [45230, 47100, 47800, 48900, 50800, 53500],
        confidence: [48500, 50000, 52500, 55500, 59000],
        lowerConfidence: [45900, 44200, 43100, 42300, 44000]
    },
    arima: {
        name: 'ARIMA Model',
        description: 'Autoregressive Integrated Moving Average time series model',
        color: '#3b82f6',
        predictions: [45230, 46500, 46900, 47500, 48500, 50500],
        confidence: [47500, 48500, 50000, 52000, 54500],
        lowerConfidence: [45500, 44500, 43800, 43000, 46500]
    },
    prophet: {
        name: 'Prophet Model',
        description: 'Facebook\'s forecasting tool for time series data',
        color: '#1d4ed8',
        predictions: [45230, 47000, 47600, 48700, 50300, 52800],
        confidence: [48200, 49500, 51500, 54000, 57000],
        lowerConfidence: [45800, 44500, 43700, 43400, 48600]
    },
    xgboost: {
        name: 'XGBoost Model',
        description: 'Gradient boosting framework for machine learning',
        color: '#7c3aed',
        predictions: [45230, 46700, 47300, 48100, 49700, 51800],
        confidence: [47900, 49000, 51000, 53000, 56000],
        lowerConfidence: [45600, 44400, 43600, 43200, 47400]
    },
    svr: {
        name: 'Support Vector Regression',
        description: 'Support Vector Machine for regression analysis',
        color: '#5b21b6',
        predictions: [45230, 46400, 47000, 47800, 49200, 51200],
        confidence: [47600, 48500, 50500, 52500, 55000],
        lowerConfidence: [45400, 44300, 43500, 43100, 47400]
    }
};

// Enhanced Notification System
function addNotification(type, title, message) {
    const notification = {
        id: Date.now(),
        type: type,
        title: title,
        message: message,
        time: new Date().toLocaleTimeString(),
        read: false
    };
    
    notifications.unshift(notification);
    updateNotificationBadge();
    updateNotificationList();
    
    // Add bounce animation to badge
    const badge = document.getElementById('notificationBadge');
    badge.classList.add('new');
    
    // Remove bounce class after animation
    setTimeout(() => {
        badge.classList.remove('new');
    }, 1000);
    
    // Auto-remove after 10 seconds with fade out animation
    setTimeout(() => {
        removeNotification(notification.id);
    }, 10000);
    
    // Add sound effect (optional)
    playNotificationSound(type);
}

function playNotificationSound(type) {
    // Create audio context for notification sounds
    const audioContext = new (window.AudioContext || window.webkitAudioContext)();
    const oscillator = audioContext.createOscillator();
    const gainNode = audioContext.createGain();
    
    oscillator.connect(gainNode);
    gainNode.connect(audioContext.destination);
    
    // Different frequencies for different notification types
    const frequencies = {
        'success': 800,
        'info': 600,
        'alert': 400,
        'warning': 500
    };
    
    oscillator.frequency.setValueAtTime(frequencies[type] || 600, audioContext.currentTime);
    oscillator.type = 'sine';
    
    gainNode.gain.setValueAtTime(0.1, audioContext.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.1);
    
    oscillator.start(audioContext.currentTime);
    oscillator.stop(audioContext.currentTime + 0.1);
}

function removeNotification(id) {
    const notificationElement = document.querySelector(`[data-notification-id="${id}"]`);
    if (notificationElement) {
        notificationElement.style.animation = 'notificationSlideOut 0.3s ease forwards';
        setTimeout(() => {
            notifications = notifications.filter(n => n.id !== id);
            updateNotificationBadge();
            updateNotificationList();
        }, 300);
    } else {
        notifications = notifications.filter(n => n.id !== id);
        updateNotificationBadge();
        updateNotificationList();
    }
}

function clearAllNotifications() {
    const notificationItems = document.querySelectorAll('.notification-item');
    notificationItems.forEach((item, index) => {
        setTimeout(() => {
            item.style.animation = 'notificationSlideOut 0.3s ease forwards';
        }, index * 100);
    });
    
    setTimeout(() => {
        notifications = [];
        updateNotificationBadge();
        updateNotificationList();
    }, notificationItems.length * 100 + 300);
}

function updateNotificationBadge() {
    const badge = document.getElementById('notificationBadge');
    const unreadCount = notifications.filter(n => !n.read).length;
    badge.textContent = unreadCount;
    
    if (unreadCount > 0) {
        badge.style.display = 'flex';
        badge.style.animation = 'badgeBounce 0.6s ease-in-out';
    } else {
        badge.style.display = 'none';
    }
}

function updateNotificationList() {
    const list = document.getElementById('notificationList');
    list.innerHTML = '';
    
    notifications.forEach((notification, index) => {
        const item = document.createElement('div');
        item.className = `notification-item ${notification.type}`;
        item.setAttribute('data-notification-id', notification.id);
        item.style.animationDelay = `${index * 0.1}s`;
        
        item.innerHTML = `
            <div class="notification-title">${notification.title}</div>
            <div class="notification-message">${notification.message}</div>
            <div class="notification-time">${notification.time}</div>
        `;
        
        // Add click to dismiss functionality
        item.addEventListener('click', () => {
            removeNotification(notification.id);
        });
        
        list.appendChild(item);
    });
}

function toggleNotifications() {
    const panel = document.getElementById('notificationPanel');
    const isActive = panel.classList.contains('active');
    
    if (isActive) {
        panel.classList.remove('active');
        // Add slide out animation
        panel.style.animation = 'notificationPanelSlideOut 0.4s ease forwards';
    } else {
        panel.classList.add('active');
        // Reset animation
        panel.style.animation = '';
    }
}

// Enhanced Modal Functions
function showLogin() {
    const modal = document.getElementById('loginModal');
    modal.style.display = 'flex';
    modal.classList.add('show');
    
    // Add entrance animations
    setTimeout(() => {
        const formGroups = modal.querySelectorAll('.form-group');
        formGroups.forEach((group, index) => {
            group.style.animationDelay = `${0.5 + index * 0.1}s`;
        });
    }, 100);
}

function showSignup() {
    const modal = document.getElementById('signupModal');
    modal.style.display = 'flex';
    modal.classList.add('show');
    
    // Add entrance animations
    setTimeout(() => {
        const formGroups = modal.querySelectorAll('.form-group');
        formGroups.forEach((group, index) => {
            group.style.animationDelay = `${0.5 + index * 0.1}s`;
        });
    }, 100);
}

function closeModal(modalId) {
    const modal = document.getElementById(modalId);
    modal.classList.remove('show');
    
    // Add exit animation
    modal.style.animation = 'modalSlideOut 0.3s ease forwards';
    
    setTimeout(() => {
        modal.style.display = 'none';
        modal.style.animation = '';
    }, 300);
}

function switchToSignup() {
    closeModal('loginModal');
    setTimeout(() => {
        showSignup();
    }, 350);
}

function switchToLogin() {
    closeModal('signupModal');
    setTimeout(() => {
        showLogin();
    }, 350);
}

// Enhanced Model Switching with animations
function switchModel(modelName) {
    currentModel = modelName;
    
    // Update active button with animation
    document.querySelectorAll('.model-btn').forEach(btn => {
        btn.classList.remove('active');
        btn.style.transform = 'scale(0.95)';
    });
    
    const activeBtn = document.querySelector(`[data-model="${modelName}"]`);
    activeBtn.classList.add('active');
    activeBtn.style.transform = 'scale(1.05)';
    
    setTimeout(() => {
        activeBtn.style.transform = '';
    }, 300);
    
    // Update chart titles and descriptions with fade animation
    const titleElement = document.getElementById('mainChartTitle');
    const descElement = document.getElementById('mainChartDescription');
    
    titleElement.style.animation = 'fadeOutIn 0.3s ease';
    descElement.style.animation = 'fadeOutIn 0.3s ease';
    
    setTimeout(() => {
        const config = modelConfigs[modelName];
        titleElement.textContent = config.name;
        descElement.textContent = config.description;
        
        titleElement.style.animation = 'fadeInUp 0.3s ease';
        descElement.style.animation = 'fadeInUp 0.3s ease';
    }, 150);
    
    // Update charts with staggered animations
    setTimeout(() => updatePredictionChart(), 200);
    setTimeout(() => updateModelComparisonChart(), 400);
    setTimeout(() => updateConfidenceChart(), 600);
    
    // Add enhanced notification
    const config = modelConfigs[modelName];
    addNotification('info', 'Model Switched', `Switched to ${config.name} - ${config.description}`);
}

// Chart Initialization
function initPredictionsCharts() {
    initPredictionChart();
    initModelComparisonChart();
    initConfidenceChart();
    initAccuracyChart();
    initErrorDistributionChart();
}

function initPredictionChart() {
    const ctx = document.getElementById('predictionChart');
    if (!ctx) return;
    
    const config = modelConfigs[currentModel];
    
    charts.prediction = new Chart(ctx, {
        type: 'line',
        data: {
            labels: ['Today', '+1D', '+3D', '+7D', '+14D', '+30D'],
            datasets: [
                {
                    label: 'Predicted Price',
                    data: config.predictions,
                    borderColor: config.color,
                    backgroundColor: `${config.color}20`,
                    borderWidth: 3,
                    fill: false,
                    tension: 0.4,
                    pointRadius: 6,
                    pointHoverRadius: 8
                },
                {
                    label: 'Upper Confidence (95%)',
                    data: [config.predictions[0], ...config.confidence],
                    borderColor: '#28a745',
                    backgroundColor: 'rgba(40, 167, 69, 0.1)',
                    borderWidth: 2,
                    borderDash: [5, 5],
                    fill: '+1',
                    tension: 0.4,
                    pointRadius: 0
                },
                {
                    label: 'Lower Confidence (95%)',
                    data: [config.predictions[0], ...config.lowerConfidence],
                    borderColor: '#dc3545',
                    backgroundColor: 'rgba(220, 53, 69, 0.1)',
                    borderWidth: 2,
                    borderDash: [5, 5],
                    fill: false,
                    tension: 0.4,
                    pointRadius: 0
                }
            ]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            animation: {
                duration: 2000,
                easing: 'easeInOutQuart'
            },
            scales: {
                y: {
                    beginAtZero: false,
                    ticks: {
                        callback: function(value) {
                            return '$' + value.toLocaleString();
                        }
                    }
                }
            },
            plugins: {
                legend: {
                    display: true,
                    position: 'top'
                },
                tooltip: {
                    callbacks: {
                        label: function(context) {
                            return context.dataset.label + ': $' + context.parsed.y.toLocaleString();
                        }
                    }
                }
            }
        }
    });
}

function initErrorDistributionChart() {
    const ctx = document.getElementById('errorDistChart');
    if (!ctx) return;
    
    // Simulate residuals histogram
    const bins = Array.from({length: 11}, (_, i) => -5 + i); // -5% to +5%
    const counts = bins.map(() => Math.floor(5 + Math.random()*20));
    
    new Chart(ctx, {
        type: 'bar',
        data: {
            labels: bins.map(b => `${b}%`),
            datasets: [{
                label: 'Residuals Count',
                data: counts,
                backgroundColor: 'rgba(99, 102, 241, 0.7)',
                borderColor: '#6366f1',
                borderWidth: 2,
                borderRadius: 8,
                borderSkipped: false
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            animation: { duration: 1800, easing: 'easeInOutBounce' },
            scales: {
                y: { beginAtZero: true },
            },
            plugins: { legend: { display: false } }
        }
    });
}
function initModelComparisonChart() {
    const ctx = document.getElementById('modelComparisonChart');
    if (!ctx) return;
    
    charts.comparison = new Chart(ctx, {
        type: 'bar',
        data: {
            labels: ['LSTM', 'ARIMA', 'Prophet', 'XGBoost', 'SVR', 'Ensemble'],
            datasets: [{
                label: 'Accuracy (%)',
                data: [94.2, 87.8, 91.5, 89.3, 85.7, 96.1],
                backgroundColor: [
                    '#8b5cf6',
                    '#3b82f6',
                    '#1d4ed8',
                    '#7c3aed',
                    '#5b21b6',
                    '#6366f1'
                ],
                borderColor: [
                    '#8b5cf6',
                    '#3b82f6',
                    '#1d4ed8',
                    '#7c3aed',
                    '#5b21b6',
                    '#6366f1'
                ],
                borderWidth: 2,
                borderRadius: 8,
                borderSkipped: false
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            animation: {
                duration: 2000,
                easing: 'easeInOutBounce'
            },
            scales: {
                y: {
                    beginAtZero: true,
                    max: 100,
                    ticks: {
                        callback: function(value) {
                            return value + '%';
                        }
                    }
                }
            },
            plugins: {
                legend: {
                    display: false
                }
            }
        }
    });
}

function initConfidenceChart() {
    const ctx = document.getElementById('confidenceChart');
    if (!ctx) return;
    
    charts.confidence = new Chart(ctx, {
        type: 'doughnut',
        data: {
            labels: ['High Confidence', 'Medium Confidence', 'Low Confidence'],
            datasets: [{
                data: [65, 25, 10],
                backgroundColor: [
                    '#28a745',
                    '#ffc107',
                    '#dc3545'
                ],
                borderWidth: 0,
                circumference: 180,
                rotation: 270,
                cutout: '75%'
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            animation: {
                duration: 2500,
                easing: 'easeInOutQuart'
            },
            plugins: {
                legend: {
                    position: 'bottom'
                }
            }
        }
    });
}

function initAccuracyChart() {
    const ctx = document.getElementById('accuracyChart');
    if (!ctx) return;
    
    charts.accuracy = new Chart(ctx, {
        type: 'radar',
        data: {
            labels: ['1D Accuracy', '7D Accuracy', '30D Accuracy', 'Trend Accuracy', 'Volatility Prediction'],
            datasets: [{
                label: 'Model Performance',
                data: [92, 87, 78, 85, 82],
                borderColor: '#6366f1',
                backgroundColor: 'rgba(99, 102, 241, 0.2)',
                borderWidth: 3,
                pointBackgroundColor: '#6366f1',
                pointBorderColor: '#fff',
                pointRadius: 6,
                pointHoverRadius: 8
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            animation: {
                duration: 2000,
                easing: 'easeInOutQuart'
            },
            scales: {
                r: {
                    beginAtZero: true,
                    max: 100,
                    ticks: {
                        stepSize: 20,
                        callback: function(value) {
                            return value + '%';
                        }
                    }
                }
            },
            plugins: {
                legend: {
                    display: false
                }
            }
        }
    });
}

// Chart Updates
function updatePredictionChart() {
    if (!charts.prediction) return;
    
    const config = modelConfigs[currentModel];
    charts.prediction.data.datasets[0].data = config.predictions;
    charts.prediction.data.datasets[0].borderColor = config.color;
    charts.prediction.data.datasets[0].backgroundColor = `${config.color}20`;
    charts.prediction.data.datasets[1].data = [config.predictions[0], ...config.confidence];
    charts.prediction.data.datasets[2].data = [config.predictions[0], ...config.lowerConfidence];
    charts.prediction.update('active');
}

function updateModelComparisonChart() {
    if (!charts.comparison) return;
    
    // Highlight current model
    const modelIndex = Object.keys(modelConfigs).indexOf(currentModel);
    charts.comparison.data.datasets[0].backgroundColor[modelIndex] = '#6366f1';
    charts.comparison.update('active');
}

function updateConfidenceChart() {
    if (!charts.confidence) return;
    
    // Update confidence based on model
    const confidenceLevels = {
        ensemble: [70, 20, 10],
        lstm: [75, 20, 5],
        arima: [60, 30, 10],
        prophet: [65, 25, 10],
        xgboost: [68, 22, 10],
        svr: [55, 35, 10]
    };
    
    charts.confidence.data.datasets[0].data = confidenceLevels[currentModel];
    charts.confidence.update('active');
}

// Price Alert System
function setPriceAlert() {
    const price = parseFloat(document.getElementById('alertPrice').value);
    const type = document.getElementById('alertType').value;
    
    if (!price || price <= 0) {
        addNotification('alert', 'Invalid Price', 'Please enter a valid price');
        
        // Add shake animation to input
        const input = document.getElementById('alertPrice');
        input.style.animation = 'shake 0.5s ease';
        setTimeout(() => {
            input.style.animation = '';
        }, 500);
        
        return;
    }
    
    const alert = {
        id: Date.now(),
        price: price,
        type: type,
        active: true,
        created: new Date()
    };
    
    priceAlerts.push(alert);
    updateActiveAlerts();
    addNotification('success', 'Alert Set', `Price alert set for $${price.toLocaleString()}`);
    
    // Clear form with animation
    const input = document.getElementById('alertPrice');
    input.style.animation = 'fadeOut 0.3s ease';
    setTimeout(() => {
        input.value = '';
        input.style.animation = 'fadeIn 0.3s ease';
    }, 150);
}

function removeAlert(id) {
    const alertElement = document.querySelector(`[data-alert-id="${id}"]`);
    if (alertElement) {
        alertElement.style.animation = 'alertSlideOut 0.3s ease forwards';
        setTimeout(() => {
            priceAlerts = priceAlerts.filter(alert => alert.id !== id);
            updateActiveAlerts();
            addNotification('info', 'Alert Removed', 'Price alert has been removed');
        }, 300);
    }
}

function updateActiveAlerts() {
    const container = document.getElementById('activeAlerts');
    container.innerHTML = '';
    
    priceAlerts.forEach((alert, index) => {
        const item = document.createElement('div');
        item.className = 'alert-item';
        item.setAttribute('data-alert-id', alert.id);
        item.style.animationDelay = `${index * 0.1}s`;
        
        item.innerHTML = `
            <div class="alert-info">
                <div class="alert-price">$${alert.price.toLocaleString()}</div>
                <div class="alert-type">Alert when price goes ${alert.type}</div>
            </div>
            <div class="alert-actions">
                <button class="alert-delete-btn" onclick="removeAlert(${alert.id})">
                    <i class="fas fa-trash"></i>
                </button>
            </div>
        `;
        container.appendChild(item);
    });
}

// Price Monitoring
function checkPriceAlerts(currentPrice) {
    priceAlerts.forEach(alert => {
        if (!alert.active) return;
        
        let triggered = false;
        if (alert.type === 'above' && currentPrice >= alert.price) {
            triggered = true;
        } else if (alert.type === 'below' && currentPrice <= alert.price) {
            triggered = true;
        }
        
        if (triggered) {
            alert.active = false;
            addNotification('alert', 'Price Alert Triggered', 
                `Bitcoin price is now $${currentPrice.toLocaleString()} (${alert.type} $${alert.price.toLocaleString()})`);
        }
    });
}

// Prediction Updates
function updatePredictionValues() {
    const config = modelConfigs[currentModel];
    
    // Update 24H prediction
    const prediction24h = config.predictions[1];
    const change24h = ((prediction24h - config.predictions[0]) / config.predictions[0] * 100).toFixed(1);
    
    document.getElementById('prediction24h').textContent = '$' + prediction24h.toLocaleString();
    document.getElementById('change24h').textContent = (change24h > 0 ? '+' : '') + change24h + '%';
    document.getElementById('change24h').className = `prediction-change ${change24h > 0 ? 'positive' : 'negative'}`;
    
    // Update 7D prediction
    const prediction7d = config.predictions[3];
    const change7d = ((prediction7d - config.predictions[0]) / config.predictions[0] * 100).toFixed(1);
    
    document.getElementById('prediction7d').textContent = '$' + prediction7d.toLocaleString();
    document.getElementById('change7d').textContent = (change7d > 0 ? '+' : '') + change7d + '%';
    document.getElementById('change7d').className = `prediction-change ${change7d > 0 ? 'positive' : 'negative'}`;
    
    // Update 30D prediction
    const prediction30d = config.predictions[5];
    const change30d = ((prediction30d - config.predictions[0]) / config.predictions[0] * 100).toFixed(1);
    
    document.getElementById('prediction30d').textContent = '$' + prediction30d.toLocaleString();
    document.getElementById('change30d').textContent = (change30d > 0 ? '+' : '') + change30d + '%';
    document.getElementById('change30d').className = `prediction-change ${change30d > 0 ? 'positive' : 'negative'}`;
    
    // Check price alerts
    checkPriceAlerts(config.predictions[0]);
}

// Animate prediction cards
function animatePredictionCards() {
    const cards = document.querySelectorAll('.prediction-card');
    cards.forEach((card, index) => {
        setTimeout(() => {
            card.style.transform = 'translateY(0) scale(1)';
            card.style.opacity = '1';
        }, index * 200);
    });
}

// Enhanced Performance Card Interactions
function initPerformanceCards() {
    const cards = document.querySelectorAll('.performance-card');
    cards.forEach((card, index) => {
        // Add entrance animation
        card.style.animation = `performanceCardSlideIn 0.6s ease ${index * 0.1}s forwards`;
        card.style.opacity = '0';
        card.style.transform = 'translateY(30px)';
        
        card.addEventListener('click', () => {
            const model = card.dataset.model;
            
            // Add click animation
            card.style.animation = 'performanceCardClick 0.3s ease';
            setTimeout(() => {
                card.style.animation = '';
            }, 300);
            
            switchModel(model);
        });
        
        // Add hover effects
        card.addEventListener('mouseenter', () => {
            card.style.transform = 'translateY(-8px) scale(1.02)';
        });
        
        card.addEventListener('mouseleave', () => {
            card.style.transform = 'translateY(0) scale(1)';
        });
    });
}

// Add CSS animations dynamically
function addDynamicAnimations() {
    const style = document.createElement('style');
    style.textContent = `
        @keyframes notificationSlideOut {
            to {
                transform: translateX(100%);
                opacity: 0;
            }
        }
        
        @keyframes notificationPanelSlideOut {
            to {
                right: -450px;
                transform: scale(0.9);
            }
        }
        
        @keyframes modalSlideOut {
            to {
                transform: scale(0.7) translateY(-50px);
                opacity: 0;
            }
        }
        
        @keyframes fadeOutIn {
            0%, 100% { opacity: 1; }
            50% { opacity: 0; }
        }
        
        @keyframes performanceCardSlideIn {
            to {
                opacity: 1;
                transform: translateY(0);
            }
        }
        
        @keyframes performanceCardClick {
            0%, 100% { transform: scale(1); }
            50% { transform: scale(0.95); }
        }
        
        @keyframes shake {
            0%, 100% { transform: translateX(0); }
            25% { transform: translateX(-5px); }
            75% { transform: translateX(5px); }
        }
        
        @keyframes fadeOut {
            to { opacity: 0; }
        }
        
        @keyframes fadeIn {
            to { opacity: 1; }
        }
        
        @keyframes alertSlideOut {
            to {
                transform: translateX(-100%);
                opacity: 0;
            }
        }
    `;
    document.head.appendChild(style);
}

// Initialize everything with enhanced animations
document.addEventListener('DOMContentLoaded', function() {
    // Add dynamic animations
    addDynamicAnimations();
    
    // Initialize charts
    initPredictionsCharts();
    
    // Initialize performance cards
    initPerformanceCards();
    
    // Set initial state for prediction cards
    const cards = document.querySelectorAll('.prediction-card');
    cards.forEach(card => {
        card.style.transform = 'translateY(20px) scale(0.9)';
        card.style.opacity = '0';
        card.style.transition = 'all 0.6s ease';
    });
    
    // Animate cards after a delay
    setTimeout(animatePredictionCards, 500);
    
    // Update predictions every 30 seconds
    setInterval(updatePredictionValues, 30000);
    
    // Add initial notifications with delays
    setTimeout(() => {
        addNotification('info', 'Welcome!', 'Explore different AI models for Bitcoin predictions');
    }, 2000);
    
    setTimeout(() => {
        addNotification('success', 'Model Update', 'LSTM model accuracy improved to 94.2%');
    }, 5000);
    
    setTimeout(() => {
        addNotification('warning', 'Market Alert', 'High volatility detected in Bitcoin market');
    }, 8000);
    
    // Close modals when clicking outside
    window.addEventListener('click', (event) => {
        const loginModal = document.getElementById('loginModal');
        const signupModal = document.getElementById('signupModal');
        
        if (event.target === loginModal) {
            closeModal('loginModal');
        }
        if (event.target === signupModal) {
            closeModal('signupModal');
        }
    });
    
    // Close notification panel when clicking outside
    window.addEventListener('click', (event) => {
        const notificationPanel = document.getElementById('notificationPanel');
        const notificationBtn = document.querySelector('.notification-btn');
        
        if (!notificationPanel.contains(event.target) && !notificationBtn.contains(event.target)) {
            notificationPanel.classList.remove('active');
        }
    });
});

// Export functions for global access
window.switchModel = switchModel;
window.toggleNotifications = toggleNotifications;
window.clearAllNotifications = clearAllNotifications;
window.setPriceAlert = setPriceAlert;
window.removeAlert = removeAlert;
window.showLogin = showLogin;
window.showSignup = showSignup;
window.closeModal = closeModal;
window.switchToSignup = switchToSignup;
window.switchToLogin = switchToLogin;