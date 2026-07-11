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
function renderTasks(tasksToRender = null) {
    const tasks = tasksToRender || getTasks();
    taskList.innerHTML = '';
    
    if (tasks.length === 0) {
        taskList.innerHTML = '<li style="text-align: center; color: #888;">No tasks found</li>';
        return;
    }
    
    tasks.forEach((task) => {
        const HTML = `
        <li data-id="${task.id}">
            <div id="task-fill">
                <div>
                    <input class="checkbox" type="checkbox" ${task.completed ? "checked" : ""}>
                    <span  class="${task.completed ? 'completed' : ''}">${task.title}</span>
                </div>
                <div style="margin-top: 18px;">
                    <span style="cursor: pointer; color: white; background-color: rgb(25, 0, 255); padding: 3px 5px; border-radius: 6px" class="edit-btn">Edit</span>
                    <span style="cursor: pointer; color: red; background-color: rgba(255, 0, 0, 0.26); padding: 3px 5px; border-radius: 6px" class="delete-btn">X</span>
                </div>
            </div>
        </li>`;
        taskList.innerHTML += HTML;
    });
    
    updateStatistics();
}

taskList.addEventListener('change', function(e) {
    if (e.target.classList.contains('checkbox')) {
        const li = e.target.closest('li');
        const taskId = parseInt(li.dataset.id);
        const task = toggleTaskCompletion(taskId);
        
        if (task) {
            const span = li.querySelector('span');
            if (task.completed) {
                span.classList.add('completed');
            } else {
                span.classList.remove('completed');
            }
            updateStatistics();
        }
    }
});

taskList.addEventListener('click', function(e) {
    // Delete task
    if (e.target.classList.contains('delete-btn')) {
        const li = e.target.closest('li');
        const taskId = parseInt(li.dataset.id);
        deleteTask(taskId);
        renderTasks();
        updateStatistics();
    }
    
    // Edit task
    if (e.target.classList.contains('edit-btn')) {
        const li = e.target.closest('li');
        const taskId = parseInt(li.dataset.id);
        const task = getTasks().find(t => t.id === taskId);
        const span = li.querySelector('span');
        
        const input = document.createElement('input');
        input.type = 'text';
        input.value = task.title;
        
        
        span.replaceWith(input);
        input.focus();
        input.select();
        input.className = 'edit-input';
        
        
        const saveEdit = () => {
            const newText = input.value.trim();
            if (newText) {
                editTask(taskId, newText);
                const newSpan = document.createElement('span');
                newSpan.textContent = newText;
                if (task.completed) newSpan.classList.add('completed');
                input.replaceWith(newSpan);
                updateStatistics();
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
addTaskBtn.addEventListener('click', function() {
    const title = taskInput.value.trim();
    const task = addTask(title);
    if (task) {
        taskInput.value = '';
        renderTasks();
        updateStatistics();
    }
});

// Enter key to add task
taskInput.addEventListener('keypress', function(e) {
    if (e.key === 'Enter') {
        addTaskBtn.click();
    }
});

// Filter Buttons
allBtn.addEventListener('click', function() {
    const tasks = filterTasks('all');
    renderTasks(tasks);
});

completedBtn.addEventListener('click', function() {
    const tasks = filterTasks('completed');
    renderTasks(tasks);
});

pendingBtn.addEventListener('click', function() {
    const tasks = filterTasks('pending');
    renderTasks(tasks);
});

// Search
searchInput.addEventListener('keyup', function() {
    const query = searchInput.value;
    const results = searchTasks(query);
    renderTasks(results);
});

// Initialize App
function initApp() {
    renderTasks();
    updateStatistics();
}


initApp();


export { renderTasks, initApp };