// Dashboard extra charts
function initDashboardExtras() {
    const orderCtx = document.getElementById('orderFlowChart');
    if (orderCtx) {
        new Chart(orderCtx, {
            type: 'line',
            data: {
                labels: Array.from({length: 30}, (_, i) => i + 1),
                datasets: [
                    {
                        label: 'Buy Pressure',
                        data: Array.from({length: 30}, () => 50 + Math.round(Math.random()*30)),
                        borderColor: '#10b981',
                        backgroundColor: 'rgba(16, 185, 129, 0.15)',
                        borderWidth: 3,
                        tension: 0.35,
                        fill: true
                    },
                    {
                        label: 'Sell Pressure',
                        data: Array.from({length: 30}, () => 45 + Math.round(Math.random()*35)),
                        borderColor: '#ef4444',
                        backgroundColor: 'rgba(239, 68, 68, 0.12)',
                        borderWidth: 3,
                        tension: 0.35,
                        fill: true
                    }
                ]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                animation: { duration: 2200, easing: 'easeInOutQuart' },
                plugins: { legend: { position: 'top' } }
            }
        });
    }
}

document.addEventListener('DOMContentLoaded', initDashboardExtras);
