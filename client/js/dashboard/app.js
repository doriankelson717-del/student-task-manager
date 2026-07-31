import { getTasks, addTask, deleteTask, editTask, toggleTaskCompletion } from './tasks.js';
import { filterTasks, getCurrentFilter } from './filter.js';
import { searchTasks } from './search.js';
import { updateStatistics } from './statistics.js';

const taskInput = document.getElementById('task-input');
const addTaskBtn = document.getElementById('add-task-btn');
const taskList = document.getElementById('task-list');
const searchInput = document.getElementById('search-bar');
const allBtn = document.getElementById('all-btn');
const completedBtn = document.getElementById('completed-btn');
const pendingBtn = document.getElementById('pending-btn');

// Render Tasks
async function renderTasks(tasksToRender = null) {
    const tasks = tasksToRender || await getTasks();
    taskList.innerHTML = '';
    
    if (tasks.length === 0) {
        taskList.innerHTML = '<li style="text-align: center; color: #888;">No tasks found</li>';
        return;
    }
    
    tasks.forEach((task) => {
        const HTML = 
        `<li data-id="${task.id}" style="background: #fffef0; padding: 18px; margin-bottom: 16px; border-radius: 18px; border: 2px solid #ffe082; border-left: 8px solid #4db6ac; display: flex; box-shadow: 0 4px 0 #bcaaa4; font-family: sans-serif; align-items: center; justify-content: space-between;">
    <div id="task-fill" style="display: flex; align-items: center; justify-content: space-between; width: 100%; gap: 15px; flex-wrap: wrap;">
        <div style="display: flex; align-items: center; gap: 12px; min-width: 150px; flex: 1;">
            <input class="checkbox" type="checkbox" ${task.completed ? "checked" : ""} style="width: 22px; height: 22px; cursor: pointer; accent-color: #4db6ac; border-radius: 6px;">
            <span class="${task.completed ? 'completed' : ''}" style="${task.completed ? 'text-decoration: line-through; color: #b0bec5; opacity: 0.7;' : 'color: #5d4037; font-weight: 500; font-size: 16px;'}">${task.title}</span>
        </div>
        <div style="display: flex; gap: 10px; align-items: center;">
            <span class="edit-btn" style="cursor: pointer; color: white; background-color: #ffb74d; padding: 6px 14px; border-radius: 12px; font-weight: bold; font-size: 14px; border: 2px solid #e65100; box-shadow: 0 3px 0 #e65100; display: inline-block;">Edit</span>
            <span class="delete-btn" style="cursor: pointer; color: white; background-color: #e57373; padding: 6px 12px; border-radius: 12px; font-weight: bold; font-size: 14px; border: 2px solid #c62828; box-shadow: 0 3px 0 #c62828; display: inline-block;">X</span>
        </div>
    </div>
</li>
`;
        taskList.innerHTML += HTML;
    });
    
    await updateStatistics();
}

renderTasks();

taskList.addEventListener('change', async function(e) {
    if (e.target.classList.contains('checkbox')) {
        const li = e.target.closest('li');
        const taskId = parseInt(li.dataset.id);
        const task = await toggleTaskCompletion(taskId);
        
        if (task) {
            const span = li.querySelector('span');
            if (task.completed) {
                span.classList.add('completed');
            } else {
                span.classList.remove('completed');
            }
            await updateStatistics();
        }
    }
});

taskList.addEventListener('click', async function(e) {
    // Delete task
    if (e.target.classList.contains('delete-btn')) {
        const li = e.target.closest('li');
        const taskId = parseInt(li.dataset.id);

        await deleteTask(taskId);
        await renderTasks();

        await updateStatistics();
    }
    
    // Edit task
    if (e.target.classList.contains('edit-btn')) {
        const li = e.target.closest('li');
        const taskId = parseInt(li.dataset.id);
        const tasks = await getTasks()
        const task = tasks.find(t => t.id === taskId);
        const span = li.querySelector('span');
        
        const input = document.createElement('input');
        input.type = 'text';
        input.value = task.title;
        
        
        span.replaceWith(input);
        input.focus();
        input.select();
        input.className = 'edit-input';
        
        
        const saveEdit = async () => {
            const newText = input.value.trim();
            if (newText) {
                await editTask(taskId, newText);
                const newSpan = document.createElement('span');
                newSpan.textContent = newText;
                if (task.completed) newSpan.classList.add('completed');
                input.replaceWith(newSpan);
                await updateStatistics();
            } else {
                const newSpan = document.createElement('span');
                newSpan.textContent = task.title;
                if (task.completed) newSpan.classList.add('completed');
                input.replaceWith(newSpan);
            }
        };
        
        input.addEventListener('blur', saveEdit);
        input.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                input.blur();
            }
        });
    }
});

// Add Task
addTaskBtn.addEventListener('click', async function() {
    const title = taskInput.value.trim();
    const task = await addTask(title);
    if (task) {
        taskInput.value = '';
        renderTasks();
        await updateStatistics();
    }
});

// Enter key to add task
taskInput.addEventListener('keypress', function(e) {
    if (e.key === 'Enter') {
        addTaskBtn.click();
    }
});

// Filter Buttons
allBtn.addEventListener('click', async function() {
    const tasks = await filterTasks('all');
    await renderTasks(tasks);
});

completedBtn.addEventListener('click', async function() {
    const tasks = await filterTasks('completed');
    await renderTasks(tasks);
});

pendingBtn.addEventListener('click', async function() {
    const tasks = await filterTasks('pending');
    await renderTasks(tasks);
});

// Search
searchInput.addEventListener('keyup', async function() {
    const query = searchInput.value;
    const results = await searchTasks(query);
    await renderTasks(results);
});

async function initApp() {
    await renderTasks();
    await updateStatistics();
}

initApp();

export { renderTasks, initApp };