let tasks = JSON.parse(localStorage.getItem('chronoflow-tasks')) || [
    { id: 1, title: 'Welcome to ChronoFlow', category: 'General', completed: false, createdAt: Date.now() }
];

export function renderTasks() {
    const div = document.createElement('div');
    div.className = 'tasks-view fade-in';

    // Header & Controls
    div.innerHTML = `
        <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 2rem;">
            <div class="tabs" style="display: flex; gap: 1rem;">
                <button class="filter-btn active" data-filter="all" style="background: var(--c-bg-card); border: 1px solid var(--c-border); color: white; padding: 8px 16px; border-radius: 8px; cursor: pointer;">All Tasks</button>
                <button class="filter-btn" data-filter="pending" style="background: transparent; border: 1px solid transparent; color: var(--c-text-muted); padding: 8px 16px; border-radius: 8px; cursor: pointer;">Pending</button>
                <button class="filter-btn" data-filter="completed" style="background: transparent; border: 1px solid transparent; color: var(--c-text-muted); padding: 8px 16px; border-radius: 8px; cursor: pointer;">Completed</button>
            </div>
        </div>

        <!-- Add Task Input Area -->
        <form id="add-task-form" style="display: flex; gap: 1rem; margin-bottom: 2rem;">
            <input type="text" id="task-input" placeholder="What needs to be done?" required
                style="flex: 1; background: var(--c-bg-card); border: 1px solid var(--c-border); padding: 1rem 1.25rem; border-radius: 12px; color: white; outline: none; transition: border-color 0.2s;">
            
            <select id="task-category" style="background: var(--c-bg-card); border: 1px solid var(--c-border); padding: 0 1rem; border-radius: 12px; color: var(--c-text-muted); outline: none;">
                <option value="General">General</option>
                <option value="Work">Work</option>
                <option value="Personal">Personal</option>
                <option value="Learning">Learning</option>
            </select>

            <button type="submit" style="
                background: var(--c-primary); 
                color: white; 
                border: none; 
                padding: 0 1.5rem; 
                border-radius: 12px; 
                font-weight: 500; 
                cursor: pointer;
                box-shadow: 0 4px 12px rgba(99, 102, 241, 0.3);
                transition: transform 0.1s;
            ">
                <i data-lucide="plus"></i>
            </button>
        </form>

        <div id="task-list-container" style="display: flex; flex-direction: column; gap: 1rem;">
            <!-- Tasks injected here -->
        </div>
    `;

    // Post-render: Attach event listeners & initial render
    setTimeout(() => {
        const form = div.querySelector('#add-task-form');
        const listContainer = div.querySelector('#task-list-container');
        const filterBtns = div.querySelectorAll('.filter-btn');

        // Initial Render of items
        renderTaskList(listContainer, 'all');

        // Handle Add Task
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            const input = div.querySelector('#task-input');
            const category = div.querySelector('#task-category');

            addTask(input.value, category.value);
            input.value = '';
            renderTaskList(listContainer, getCurrentFilter(div));
        });

        // Handle Filters
        filterBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                // Update active state
                filterBtns.forEach(b => {
                    b.classList.remove('active');
                    b.style.background = 'transparent';
                    b.style.color = 'var(--c-text-muted)';
                });
                btn.classList.add('active');
                btn.style.background = 'var(--c-bg-card)';
                btn.style.color = 'white';

                renderTaskList(listContainer, btn.dataset.filter);
            });
        });

        // Re-init icons
        if (window.lucide) window.lucide.createIcons();
    }, 0);

    return div;
}

function getCurrentFilter(container) {
    const active = container.querySelector('.filter-btn.active');
    return active ? active.dataset.filter : 'all';
}

function renderTaskList(container, filter) {
    container.innerHTML = '';

    let filteredTasks = tasks;
    if (filter === 'pending') filteredTasks = tasks.filter(t => !t.completed);
    if (filter === 'completed') filteredTasks = tasks.filter(t => t.completed);

    if (filteredTasks.length === 0) {
        container.innerHTML = `
            <div style="text-align: center; padding: 3rem; color: var(--c-text-muted); opacity: 0.6;">
                <p>No tasks found</p>
            </div>
        `;
        return;
    }

    filteredTasks.forEach(task => {
        const el = document.createElement('div');
        el.className = 'task-item fade-in';
        el.style.cssText = `
            background: var(--c-bg-card);
            padding: 1.25rem;
            border-radius: 12px;
            border: 1px solid var(--c-border);
            display: flex;
            align-items: center;
            gap: 1rem;
            transition: all 0.2s ease;
            ${task.completed ? 'opacity: 0.5;' : ''}
        `;

        el.innerHTML = `
            <div class="toggle-btn" role="button" style="
                width: 24px; 
                height: 24px; 
                border: 2px solid ${task.completed ? 'var(--c-accent)' : 'var(--c-text-muted)'}; 
                border-radius: 8px; 
                display: flex;
                align-items: center;
                justify-content: center;
                background: ${task.completed ? 'rgba(16, 185, 129, 0.2)' : 'transparent'};
                cursor: pointer;
                transition: all 0.2s;
            ">
                ${task.completed ? '<i data-lucide="check" style="width: 14px; height: 14px; color: var(--c-accent);"></i>' : ''}
            </div>
            
            <div style="flex: 1; min-width: 0;">
                <p style="font-weight: 500; margin-bottom: 4px; text-decoration: ${task.completed ? 'line-through' : 'none'}; white-space: nowrap; overflow: hidden; text-overflow: ellipsis;">${task.title}</p>
                <div style="display: flex; gap: 8px;">
                    <span style="font-size: 0.75rem; color: var(--c-text-muted); background: rgba(255,255,255,0.05); padding: 2px 8px; border-radius: 4px;">${task.category}</span>
                </div>
            </div>

            <button class="delete-btn" style="background: transparent; border: none; color: var(--c-text-muted); cursor: pointer; opacity: 0; transition: opacity 0.2s;">
                <i data-lucide="trash-2" style="width: 18px; height: 18px; color: #ef4444;"></i>
            </button>
        `;

        // Hover effect for delete button
        el.addEventListener('mouseenter', () => el.querySelector('.delete-btn').style.opacity = '1');
        el.addEventListener('mouseleave', () => el.querySelector('.delete-btn').style.opacity = '0');

        // Events
        el.querySelector('.toggle-btn').addEventListener('click', () => {
            toggleTask(task.id);
            renderTaskList(container, filter);
        });

        el.querySelector('.delete-btn').addEventListener('click', () => {
            if (confirm('Delete this task?')) {
                deleteTask(task.id);
                renderTaskList(container, filter);
            }
        });

        container.appendChild(el);
    });

    if (window.lucide) window.lucide.createIcons();
}

function addTask(title, category) {
    const newTask = {
        id: Date.now(),
        title,
        category,
        completed: false,
        createdAt: Date.now()
    };
    tasks.unshift(newTask); // Add to top
    saveTasks();
}

function toggleTask(id) {
    tasks = tasks.map(t => t.id === id ? { ...t, completed: !t.completed } : t);
    saveTasks();
}

function deleteTask(id) {
    tasks = tasks.filter(t => t.id !== id);
    saveTasks();
}

function saveTasks() {
    localStorage.setItem('chronoflow-tasks', JSON.stringify(tasks));
}
