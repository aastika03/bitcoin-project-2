// News Page Charts
function initNewsCharts() {
    // News Sentiment Analysis Chart
    const newsSentimentCtx = document.getElementById('newsSentimentChart');
    if (newsSentimentCtx) {
        new Chart(newsSentimentCtx, {
            type: 'line',
            data: {
                labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
                datasets: [
                    {
                        label: 'Positive Sentiment',
                        data: [65, 70, 68, 75, 72, 78, 80],
                        borderColor: '#28a745',
                        backgroundColor: 'rgba(40, 167, 69, 0.1)',
                        borderWidth: 3,
                        fill: true,
                        tension: 0.4
                    },
                    {
                        label: 'Negative Sentiment',
                        data: [20, 18, 22, 15, 18, 12, 10],
                        borderColor: '#dc3545',
                        backgroundColor: 'rgba(220, 53, 69, 0.1)',
                        borderWidth: 3,
                        fill: true,
                        tension: 0.4
                    },
                    {
                        label: 'Neutral Sentiment',
                        data: [15, 12, 10, 10, 10, 10, 10],
                        borderColor: '#ffc107',
                        backgroundColor: 'rgba(255, 193, 7, 0.1)',
                        borderWidth: 3,
                        fill: true,
                        tension: 0.4
                    }
                ]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                animation: {
                    duration: 2500,
                    easing: 'easeInOutQuart'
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
                        display: true,
                        position: 'top'
                    }
                }
            }
        });
    }

    // Social Media Buzz Chart
    const socialBuzzCtx = document.getElementById('socialBuzzChart');
    if (socialBuzzCtx) {
        new Chart(socialBuzzCtx, {
            type: 'bar',
            data: {
                labels: ['Twitter', 'Reddit', 'Telegram', 'Discord', 'YouTube', 'TikTok'],
                datasets: [
                    {
                        label: 'Mentions (K)',
                        data: [150, 89, 45, 32, 67, 23],
                        backgroundColor: [
                            '#1da1f2',
                            '#ff4500',
                            '#0088cc',
                            '#7289da',
                            '#ff0000',
                            '#000000'
                        ],
                        borderRadius: 8,
                        borderSkipped: false
                    }
                ]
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
                        ticks: {
                            callback: function(value) {
                                return value + 'K';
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

    // News Impact Score Chart
    const impactCtx = document.getElementById('impactChart');
    if (impactCtx) {
        new Chart(impactCtx, {
            type: 'scatter',
            data: {
                datasets: [{
                    label: 'News Impact vs Price Change',
                    data: generateNewsImpactData(),
                    backgroundColor: function(context) {
                        const value = context.parsed.y;
                        return value > 0 ? 'rgba(40, 167, 69, 0.6)' : 'rgba(220, 53, 69, 0.6)';
                    },
                    borderColor: function(context) {
                        const value = context.parsed.y;
                        return value > 0 ? '#28a745' : '#dc3545';
                    },
                    borderWidth: 2,
                    pointRadius: 8,
                    pointHoverRadius: 10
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
                    x: {
                        title: {
                            display: true,
                            text: 'News Impact Score'
                        },
                        min: 0,
                        max: 10
                    },
                    y: {
                        title: {
                            display: true,
                            text: 'Price Change %'
                        },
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

    // Trending Topics Chart (Word Cloud simulation)
    const topicsCtx = document.getElementById('topicsChart');
    if (topicsCtx) {
        new Chart(topicsCtx, {
            type: 'bubble',
            data: {
                datasets: [{
                    label: 'Trending Topics',
                    data: [
                        { x: 20, y: 30, r: 25, topic: 'Bitcoin' },
                        { x: 40, y: 50, r: 20, topic: 'ETF' },
                        { x: 60, y: 20, r: 15, topic: 'Mining' },
                        { x: 30, y: 70, r: 18, topic: 'Regulation' },
                        { x: 70, y: 60, r: 12, topic: 'DeFi' },
                        { x: 50, y: 40, r: 22, topic: 'Adoption' },
                        { x: 80, y: 30, r: 10, topic: 'Halving' },
                        { x: 25, y: 55, r: 14, topic: 'Staking' }
                    ],
                    backgroundColor: [
                        'rgba(247, 147, 26, 0.6)',
                        'rgba(74, 144, 226, 0.6)',
                        'rgba(40, 167, 69, 0.6)',
                        'rgba(220, 53, 69, 0.6)',
                        'rgba(255, 193, 7, 0.6)',
                        'rgba(153, 69, 255, 0.6)',
                        'rgba(0, 212, 170, 0.6)',
                        'rgba(108, 117, 125, 0.6)'
                    ],
                    borderColor: [
                        '#f7931a', '#4a90e2', '#28a745', '#dc3545',
                        '#ffc107', '#9945ff', '#00d4aa', '#6c757d'
                    ],
                    borderWidth: 2
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                animation: {
                    duration: 2500,
                    easing: 'easeInOutQuart'
                },
                scales: {
                    x: {
                        display: false,
                        min: 0,
                        max: 100
                    },
                    y: {
                        display: false,
                        min: 0,
                        max: 100
                    }
                },
                plugins: {
                    legend: {
                        display: false
                    },
                    tooltip: {
                        callbacks: {
                            label: function(context) {
                                return context.raw.topic + ' (Mentions: ' + context.raw.r * 10 + ')';
                            }
                        }
                    }
                }
            }
        });
    }

    // Headline Velocity Side Chart
    const velocityCtx = document.getElementById('headlineVelocityChart');
    if (velocityCtx) {
        new Chart(velocityCtx, {
            type: 'line',
            data: {
                labels: Array.from({length: 24}, (_, i) => `${i}:00`),
                datasets: [{
                    label: 'Headlines per hour',
                    data: Array.from({length: 24}, () => 20 + Math.round(Math.random()*25)),
                    borderColor: '#3b82f6',
                    backgroundColor: 'rgba(59, 130, 246, 0.15)',
                    borderWidth: 3,
                    fill: true,
                    tension: 0.35
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                animation: { duration: 2000, easing: 'easeInOutQuart' },
                plugins: { legend: { position: 'top' } }
            }
        });
    }

    // Source Reliability Side Chart (fills empty space)
    const reliabilityCtx = document.getElementById('sourceReliabilityChart');
    if (reliabilityCtx) {
        new Chart(reliabilityCtx, {
            type: 'radar',
            data: {
                labels: ['CryptoNews', 'MarketWatch', 'DeFi Pulse', 'BlockchainToday', 'CoinTelegraph', 'The Block'],
                datasets: [{
                    label: 'Reliability Score',
                    data: [80, 85, 70, 75, 88, 82],
                    borderColor: '#22c55e',
                    backgroundColor: 'rgba(34, 197, 94, 0.2)',
                    borderWidth: 2,
                    pointRadius: 4
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                animation: { duration: 2200, easing: 'easeInOutQuart' },
                scales: { r: { beginAtZero: true, max: 100, ticks: { stepSize: 20 } } },
                plugins: { legend: { display: false } }
            }
        });
    }
}

// Generate news impact data
function generateNewsImpactData() {
    const data = [];
    const newsEvents = [
        { impact: 8.5, change: 5.2 },
        { impact: 7.2, change: 3.8 },
        { impact: 9.1, change: -2.1 },
        { impact: 6.8, change: 2.5 },
        { impact: 8.9, change: 4.7 },
        { impact: 5.5, change: 1.2 },
        { impact: 7.8, change: -1.8 },
        { impact: 9.5, change: 6.3 },
        { impact: 4.2, change: 0.8 },
        { impact: 8.1, change: 3.9 },
        { impact: 6.5, change: -0.5 },
        { impact: 7.9, change: 4.1 }
    ];
    
    return newsEvents.map(event => ({
        x: event.impact,
        y: event.change
    }));
}

// Animate news articles
function animateNewsArticles() {
    const articles = document.querySelectorAll('.news-card');
    articles.forEach((article, index) => {
        article.style.opacity = '0';
        article.style.transform = 'translateY(30px)';
        article.style.transition = 'all 0.6s ease';
        
        setTimeout(() => {
            article.style.opacity = '1';
            article.style.transform = 'translateY(0)';
        }, index * 200);
    });
}

// Update news sentiment in real-time
function updateNewsSentiment() {
    const sentimentElements = document.querySelectorAll('.news-sentiment');
    
    sentimentElements.forEach(element => {
        const currentSentiment = element.textContent.trim();
        const sentiments = ['Bullish', 'Neutral', 'Bearish'];
        const colors = ['positive', 'neutral', 'negative'];
        const icons = ['fa-arrow-up', 'fa-minus', 'fa-arrow-down'];
        
        // Randomly change sentiment (simulate real-time updates)
        if (Math.random() < 0.1) { // 10% chance to change
            const randomIndex = Math.floor(Math.random() * sentiments.length);
            const newSentiment = sentiments[randomIndex];
            const newColor = colors[randomIndex];
            const newIcon = icons[randomIndex];
            
            element.className = `news-sentiment ${newColor}`;
            element.innerHTML = `<i class="fas ${newIcon}"></i> ${newSentiment}`;
            
            // Add pulse animation
            element.style.animation = 'pulse 0.5s ease';
            setTimeout(() => {
                element.style.animation = '';
            }, 500);
        }
    });
}

// Initialize news page
document.addEventListener('DOMContentLoaded', function() {
    initNewsCharts();
    
    // Animate news articles after a delay
    setTimeout(animateNewsArticles, 500);
    
    // Update news sentiment every 30 seconds
    setInterval(updateNewsSentiment, 30000);
    
    // Add hover effects to news cards
    const newsCards = document.querySelectorAll('.news-card');
    newsCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-5px) scale(1.02)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });
    });
    
    // Add click handlers for news articles
    newsCards.forEach(card => {
        card.addEventListener('click', function() {
            // Simulate opening article
            this.style.transform = 'scale(0.98)';
            setTimeout(() => {
                this.style.transform = 'scale(1)';
                alert('Opening full article... (Demo)');
            }, 150);
        });
    });
});