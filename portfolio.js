// Portfolio Page Charts
function initPortfolioCharts() {
    // Portfolio Performance Chart
    const portfolioCtx = document.getElementById('portfolioChart');
    if (portfolioCtx) {
        new Chart(portfolioCtx, {
            type: 'line',
            data: {
                labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
                datasets: [
                    {
                        label: 'Portfolio Value',
                        data: [100000, 105000, 98000, 110000, 115000, 108000, 120000, 118000, 125000, 122000, 125430, 125430],
                        borderColor: '#f7931a',
                        backgroundColor: 'rgba(247, 147, 26, 0.1)',
                        borderWidth: 3,
                        fill: true,
                        tension: 0.4,
                        pointRadius: 4,
                        pointHoverRadius: 6
                    },
                    {
                        label: 'Benchmark (S&P 500)',
                        data: [100000, 102000, 95000, 105000, 108000, 103000, 112000, 110000, 115000, 113000, 118000, 120000],
                        borderColor: '#4a90e2',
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
                        ticks: {
                            callback: function(value) {
                                return '$' + (value / 1000).toFixed(0) + 'K';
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

    // Asset Allocation Chart
    const allocationCtx = document.getElementById('allocationChart');
    if (allocationCtx) {
        new Chart(allocationCtx, {
            type: 'doughnut',
            data: {
                labels: ['Bitcoin', 'Ethereum', 'Cardano', 'Solana', 'Chainlink', 'Others'],
                datasets: [{
                    data: [90.2, 7.1, 1.2, 0.8, 0.4, 0.3],
                    backgroundColor: [
                        '#f7931a',
                        '#627eea',
                        '#0033ad',
                        '#9945ff',
                        '#375bd2',
                        '#6c757d'
                    ],
                    borderWidth: 0,
                    hoverOffset: 15
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                animation: {
                    duration: 2000,
                    easing: 'easeInOutQuart'
                },
                cutout: '60%',
                plugins: {
                    legend: {
                        position: 'bottom',
                        labels: {
                            padding: 20,
                            usePointStyle: true
                        }
                    },
                    tooltip: {
                        callbacks: {
                            label: function(context) {
                                return context.label + ': ' + context.parsed + '%';
                            }
                        }
                    }
                }
            }
        });
    }

    // Portfolio Risk Chart
    const portfolioRiskCtx = document.getElementById('portfolioRiskChart');
    if (portfolioRiskCtx) {
        new Chart(portfolioRiskCtx, {
            type: 'doughnut',
            data: {
                labels: ['Low Risk', 'Medium Risk', 'High Risk'],
                datasets: [{
                    data: [25, 45, 30],
                    backgroundColor: [
                        '#28a745',
                        '#ffc107',
                        '#dc3545'
                    ],
                    borderWidth: 0,
                    circumference: 180,
                    rotation: 270,
                    cutout: '70%'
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

    // Monthly Returns Chart
    const returnsCtx = document.getElementById('returnsChart');
    if (returnsCtx) {
        new Chart(returnsCtx, {
            type: 'bar',
            data: {
                labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
                datasets: [{
                    label: 'Monthly Returns %',
                    data: [5.0, -6.7, 12.2, 4.5, -6.1, 11.1, -1.7, 5.9, -2.4, 2.8, 0.0, 0.0],
                    backgroundColor: function(context) {
                        const value = context.parsed.y;
                        return value >= 0 ? 'rgba(40, 167, 69, 0.8)' : 'rgba(220, 53, 69, 0.8)';
                    },
                    borderColor: function(context) {
                        const value = context.parsed.y;
                        return value >= 0 ? '#28a745' : '#dc3545';
                    },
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
                    },
                    tooltip: {
                        callbacks: {
                            label: function(context) {
                                return 'Return: ' + context.parsed.y + '%';
                            }
                        }
                    }
                }
            }
        });
    }

    // Sharpe Ratio Side Chart
    const sharpeCtx = document.getElementById('sharpeChart');
    if (sharpeCtx) {
        new Chart(sharpeCtx, {
            type: 'line',
            data: {
                labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
                datasets: [{
                    label: 'Sharpe Ratio',
                    data: [0.8, 0.6, 1.1, 1.3, 0.9, 1.4, 1.2, 1.5, 1.7, 1.4, 1.6, 1.8],
                    borderColor: '#8b5cf6',
                    backgroundColor: 'rgba(139, 92, 246, 0.15)',
                    borderWidth: 3,
                    tension: 0.35,
                    pointRadius: 4,
                    pointHoverRadius: 7
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                animation: { duration: 2200, easing: 'easeInOutQuart' },
                scales: {
                    y: { beginAtZero: false }
                },
                plugins: { legend: { position: 'top' } }
            }
        });
    }
}

// Animate portfolio summary cards
function animatePortfolioSummary() {
    const summaryCards = document.querySelectorAll('.summary-card');
    summaryCards.forEach((card, index) => {
        setTimeout(() => {
            card.style.transform = 'translateY(0) scale(1)';
            card.style.opacity = '1';
        }, index * 150);
    });
}

// Update portfolio values with animation
function updatePortfolioValues() {
    const portfolioValue = document.querySelector('.summary-card:nth-child(1) .summary-value');
    const profitLoss = document.querySelector('.summary-card:nth-child(2) .summary-value');
    
    if (portfolioValue && profitLoss) {
        // Simulate portfolio changes
        const currentValue = 125430;
        const variation = (Math.random() - 0.5) * 2000;
        const newValue = Math.round(currentValue + variation);
        const profit = newValue - 111540; // Original investment
        
        // Animate portfolio value
        portfolioValue.style.transform = 'scale(1.1)';
        portfolioValue.style.color = variation > 0 ? '#28a745' : '#dc3545';
        
        setTimeout(() => {
            portfolioValue.textContent = '$' + newValue.toLocaleString();
            portfolioValue.style.transform = 'scale(1)';
            portfolioValue.style.color = '';
        }, 300);
        
        // Animate profit/loss
        setTimeout(() => {
            profitLoss.style.transform = 'scale(1.1)';
            profitLoss.style.color = profit > 0 ? '#28a745' : '#dc3545';
            
            setTimeout(() => {
                profitLoss.textContent = (profit > 0 ? '+' : '') + '$' + profit.toLocaleString();
                profitLoss.style.transform = 'scale(1)';
                profitLoss.style.color = '';
            }, 300);
        }, 500);
    }
}

// Animate holdings table rows
function animateHoldingsTable() {
    const rows = document.querySelectorAll('.holdings-table-content tbody tr');
    rows.forEach((row, index) => {
        row.style.opacity = '0';
        row.style.transform = 'translateX(-20px)';
        row.style.transition = 'all 0.6s ease';
        
        setTimeout(() => {
            row.style.opacity = '1';
            row.style.transform = 'translateX(0)';
        }, index * 200);
    });
}

// Initialize portfolio page
document.addEventListener('DOMContentLoaded', function() {
    initPortfolioCharts();
    
    // Set initial state for summary cards
    const summaryCards = document.querySelectorAll('.summary-card');
    summaryCards.forEach(card => {
        card.style.transform = 'translateY(20px) scale(0.9)';
        card.style.opacity = '0';
        card.style.transition = 'all 0.6s ease';
    });
    
    // Animate elements after a delay
    setTimeout(animatePortfolioSummary, 300);
    setTimeout(animateHoldingsTable, 800);
    
    // Update portfolio values every 20 seconds
    setInterval(updatePortfolioValues, 20000);
    
    // Add hover effects to table rows
    const tableRows = document.querySelectorAll('.holdings-table-content tbody tr');
    tableRows.forEach(row => {
        row.addEventListener('mouseenter', function() {
            this.style.transform = 'translateX(5px)';
            this.style.boxShadow = '0 4px 8px rgba(0,0,0,0.1)';
        });
        
        row.addEventListener('mouseleave', function() {
            this.style.transform = 'translateX(0)';
            this.style.boxShadow = 'none';
        });
    });
});