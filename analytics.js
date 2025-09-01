// Analytics Page Charts
function initAnalyticsCharts() {
    // Historical Chart
    const historicalCtx = document.getElementById('historicalChart');
    if (historicalCtx) {
        new Chart(historicalCtx, {
            type: 'line',
            data: {
                labels: ['2020', '2021', '2022', '2023', '2024', '2025'],
                datasets: [
                    {
                        label: 'Bitcoin Price',
                        data: [10000, 35000, 20000, 30000, 42000, 45230],
                        borderColor: '#f7931a',
                        backgroundColor: 'rgba(247, 147, 26, 0.1)',
                        borderWidth: 3,
                        fill: true,
                        tension: 0.4
                    },
                    {
                        label: '50-day MA',
                        data: [9500, 32000, 22000, 28000, 40000, 43000],
                        borderColor: '#4a90e2',
                        backgroundColor: 'transparent',
                        borderWidth: 2,
                        borderDash: [5, 5]
                    },
                    {
                        label: '200-day MA',
                        data: [8000, 28000, 25000, 26000, 38000, 41000],
                        borderColor: '#dc3545',
                        backgroundColor: 'transparent',
                        borderWidth: 2,
                        borderDash: [10, 5]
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
                    }
                }
            }
        });
    }

    // Volatility Chart
    const volatilityCtx = document.getElementById('volatilityChart');
    if (volatilityCtx) {
        new Chart(volatilityCtx, {
            type: 'bar',
            data: {
                labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
                datasets: [{
                    label: 'Volatility %',
                    data: [15, 22, 18, 12, 25, 20],
                    backgroundColor: function(context) {
                        const value = context.parsed.y;
                        if (value > 20) return '#dc3545';
                        if (value > 15) return '#ffc107';
                        return '#28a745';
                    },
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
                        ticks: {
                            callback: function(value) {
                                return value + '%';
                            }
                        }
                    }
                }
            }
        });
    }

    // Patterns Chart
    const patternsCtx = document.getElementById('patternsChart');
    if (patternsCtx) {
        new Chart(patternsCtx, {
            type: 'line',
            data: {
                labels: Array.from({length: 30}, (_, i) => i + 1),
                datasets: [
                    {
                        label: 'Price',
                        data: generatePatternData(),
                        borderColor: '#f7931a',
                        backgroundColor: 'rgba(247, 147, 26, 0.1)',
                        borderWidth: 2,
                        fill: true,
                        tension: 0.4
                    },
                    {
                        label: 'Support',
                        data: Array(30).fill(42000),
                        borderColor: '#28a745',
                        backgroundColor: 'transparent',
                        borderWidth: 2,
                        borderDash: [5, 5],
                        pointRadius: 0
                    },
                    {
                        label: 'Resistance',
                        data: Array(30).fill(48000),
                        borderColor: '#dc3545',
                        backgroundColor: 'transparent',
                        borderWidth: 2,
                        borderDash: [5, 5],
                        pointRadius: 0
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
                        beginAtZero: false,
                        min: 40000,
                        max: 50000,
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

    // Sentiment Chart (Gauge)
    const sentimentCtx = document.getElementById('sentimentChart');
    if (sentimentCtx) {
        new Chart(sentimentCtx, {
            type: 'doughnut',
            data: {
                labels: ['Bullish', 'Neutral', 'Bearish'],
                datasets: [{
                    data: [65, 25, 10],
                    backgroundColor: ['#28a745', '#ffc107', '#dc3545'],
                    borderWidth: 0,
                    circumference: 180,
                    rotation: 270
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                animation: {
                    duration: 2000,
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

    // Correlation Chart (Heatmap simulation)
    const correlationCtx = document.getElementById('correlationChart');
    if (correlationCtx) {
        new Chart(correlationCtx, {
            type: 'scatter',
            data: {
                datasets: [
                    {
                        label: 'BTC vs ETH',
                        data: generateCorrelationData(0.8),
                        backgroundColor: '#f7931a',
                        borderColor: '#f7931a'
                    },
                    {
                        label: 'BTC vs Gold',
                        data: generateCorrelationData(-0.3),
                        backgroundColor: '#ffd700',
                        borderColor: '#ffd700'
                    },
                    {
                        label: 'BTC vs S&P500',
                        data: generateCorrelationData(0.4),
                        backgroundColor: '#4a90e2',
                        borderColor: '#4a90e2'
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
                    x: {
                        title: {
                            display: true,
                            text: 'Bitcoin Returns %'
                        }
                    },
                    y: {
                        title: {
                            display: true,
                            text: 'Asset Returns %'
                        }
                    }
                }
            }
        });
    }

    // Technical Indicators Chart
    const technicalCtx = document.getElementById('technicalChart');
    if (technicalCtx) {
        new Chart(technicalCtx, {
            type: 'line',
            data: {
                labels: Array.from({length: 20}, (_, i) => i + 1),
                datasets: [
                    {
                        label: 'RSI',
                        data: generateRSIData(),
                        borderColor: '#9945ff',
                        backgroundColor: 'rgba(153, 69, 255, 0.1)',
                        yAxisID: 'y1',
                        borderWidth: 2
                    },
                    {
                        label: 'MACD',
                        data: generateMACDData(),
                        borderColor: '#00d4aa',
                        backgroundColor: 'rgba(0, 212, 170, 0.1)',
                        yAxisID: 'y2',
                        borderWidth: 2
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
                    y1: {
                        type: 'linear',
                        display: true,
                        position: 'left',
                        min: 0,
                        max: 100,
                        title: {
                            display: true,
                            text: 'RSI'
                        }
                    },
                    y2: {
                        type: 'linear',
                        display: true,
                        position: 'right',
                        title: {
                            display: true,
                            text: 'MACD'
                        },
                        grid: {
                            drawOnChartArea: false
                        }
                    }
                }
            }
        });
    }

    // On-chain Activity Side Chart
    const onchainCtx = document.getElementById('onchainChart');
    if (onchainCtx) {
        new Chart(onchainCtx, {
            type: 'line',
            data: {
                labels: Array.from({length: 12}, (_, i) => `M${i+1}`),
                datasets: [
                    {
                        label: 'Active Addresses (K)',
                        data: Array.from({length: 12}, () => 300 + Math.round(Math.random()*80)),
                        borderColor: '#6366f1',
                        backgroundColor: 'rgba(99, 102, 241, 0.15)',
                        borderWidth: 3,
                        tension: 0.35,
                        yAxisID: 'y'
                    },
                    {
                        label: 'Transactions (K)',
                        data: Array.from({length: 12}, () => 450 + Math.round(Math.random()*120)),
                        borderColor: '#8b5cf6',
                        backgroundColor: 'rgba(139, 92, 246, 0.12)',
                        borderWidth: 3,
                        tension: 0.35,
                        yAxisID: 'y1'
                    }
                ]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                animation: {
                    duration: 2200,
                    easing: 'easeInOutQuart'
                },
                scales: {
                    y: {
                        beginAtZero: false,
                        position: 'left',
                        ticks: {
                            callback: (v)=> v + 'K'
                        }
                    },
                    y1: {
                        beginAtZero: false,
                        position: 'right',
                        grid: { drawOnChartArea: false },
                        ticks: {
                            callback: (v)=> v + 'K'
                        }
                    }
                },
                plugins: {
                    legend: { position: 'top' }
                }
            }
        });
    }

    // Miner Revenue Side Chart (fills empty space)
    const minerCtx = document.getElementById('minerRevenueChart');
    if (minerCtx) {
        new Chart(minerCtx, {
            type: 'bar',
            data: {
                labels: Array.from({length: 12}, (_, i) => `M${i+1}`),
                datasets: [{
                    label: 'Miner Revenue ($M)',
                    data: Array.from({length: 12}, () => 200 + Math.round(Math.random()*120)),
                    backgroundColor: 'rgba(247, 147, 26, 0.35)',
                    borderColor: '#f7931a',
                    borderWidth: 2,
                    borderRadius: 8,
                    borderSkipped: false
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                animation: { duration: 2000, easing: 'easeInOutQuart' },
                plugins: { legend: { position: 'top' } },
                scales: { y: { beginAtZero: true, ticks: { callback: (v)=> '$' + v + 'M' } } }
            }
        });
    }
}

// Helper functions for generating data
function generatePatternData() {
    const data = [];
    let price = 44000;
    for (let i = 0; i < 30; i++) {
        price += (Math.random() - 0.5) * 1000;
        price = Math.max(41000, Math.min(49000, price));
        data.push(Math.round(price));
    }
    return data;
}

function generateCorrelationData(correlation) {
    const data = [];
    for (let i = 0; i < 50; i++) {
        const x = (Math.random() - 0.5) * 20;
        const y = x * correlation + (Math.random() - 0.5) * 10;
        data.push({x: x, y: y});
    }
    return data;
}

function generateRSIData() {
    const data = [];
    for (let i = 0; i < 20; i++) {
        data.push(30 + Math.random() * 40);
    }
    return data;
}

function generateMACDData() {
    const data = [];
    for (let i = 0; i < 20; i++) {
        data.push((Math.random() - 0.5) * 200);
    }
    return data;
}

// Initialize charts when page loads
document.addEventListener('DOMContentLoaded', function() {
    initAnalyticsCharts();
});