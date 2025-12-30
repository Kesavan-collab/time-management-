import { renderTasks } from './tasks.js';
import { renderTimer } from './timer.js';

// Simple Router / State Management
const STATE = {
    currentView: 'dashboard'
};

const views = {
    dashboard: renderDashboard,
    tasks: renderTasks,
    timer: renderTimer,
    analytics: renderAnalytics
};

document.addEventListener('DOMContentLoaded', () => {
    // Initialize Icons
    lucide.createIcons();
    
    // Initial Render
    navigateTo('dashboard');
    
    // Setup Navigation Listeners
    setupNavigation();
});

function setupNavigation() {
    const navItems = document.querySelectorAll('.nav-item');
    
    navItems.forEach(item => {
        item.addEventListener('click', (e) => {
            const view = item.getAttribute('data-view');
            navigateTo(view);
            
            // Update Active State
            navItems.forEach(nav => nav.classList.remove('active'));
            item.classList.add('active');
        });
    });
}

function navigateTo(viewName) {
    if (!views[viewName]) return;
    
    STATE.currentView = viewName;
    
    // Update Header Title
    const title = viewName.charAt(0).toUpperCase() + viewName.slice(1);
    document.getElementById('page-title').textContent = title;
    
    // Render View
    const container = document.getElementById('view-container');
    container.innerHTML = ''; // Clear current content
    
    const viewContent = views[viewName]();
    container.appendChild(viewContent);
    
    // Re-initialize icons for new content
    lucide.createIcons();
}

// View Render Functions (Micro-Component approach)

function renderDashboard() {
    const div = document.createElement('div');
    div.className = 'dashboard-view fade-in';
    div.innerHTML = `
        <div class="welcome-banner" style="
            background: var(--g-primary);
            padding: 2.5rem;
            border-radius: 20px;
            color: white;
            margin-bottom: 2rem;
            box-shadow: var(--shadow-glow);
        ">
            <h2 style="font-family: var(--font-display); font-size: 2rem; margin-bottom: 0.5rem;">Good afternoon, User!</h2>
            <p style="opacity: 0.9; font-size: 1.1rem;">Ready to stay productive today?</p>
        </div>

        <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); gap: 1.5rem;">
            <div class="card" style="background: var(--c-bg-card); padding: 1.5rem; border-radius: 16px; border: 1px solid var(--c-border);">
                <div style="display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 1rem;">
                    <h3 style="font-weight: 500; color: var(--c-text-muted);">Tasks Pending</h3>
                    <div style="background: rgba(99, 102, 241, 0.1); padding: 8px; border-radius: 8px; color: var(--c-primary);">
                        <i data-lucide="list-todo" style="width: 20px; height: 20px;"></i>
                    </div>
                </div>
                <p style="font-family: var(--font-display); font-size: 2.5rem; font-weight: 700;">5</p>
                <p style="font-size: 0.9rem; color: var(--c-text-muted); margin-top: 0.5rem;">2 due today</p>
            </div>

            <div class="card" style="background: var(--c-bg-card); padding: 1.5rem; border-radius: 16px; border: 1px solid var(--c-border);">
                <div style="display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 1rem;">
                    <h3 style="font-weight: 500; color: var(--c-text-muted);">Focus Time</h3>
                    <div style="background: rgba(16, 185, 129, 0.1); padding: 8px; border-radius: 8px; color: var(--c-accent);">
                        <i data-lucide="clock" style="width: 20px; height: 20px;"></i>
                    </div>
                </div>
                <p style="font-family: var(--font-display); font-size: 2.5rem; font-weight: 700;">1h 30m</p>
                <p style="font-size: 0.9rem; color: var(--c-text-muted); margin-top: 0.5rem;">+15% from yesterday</p>
            </div>
        </div>
    `;
    return div;
}

function renderAnalytics() {
    const div = document.createElement('div');
    div.innerHTML = `<h2 style="color: var(--c-text-muted);">Analytics Module Coming Soon...</h2>`;
    return div;
}
