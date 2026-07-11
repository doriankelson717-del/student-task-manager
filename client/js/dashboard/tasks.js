import { loadTasks, saveTasks } from './storage.js';

let tasks = loadTasks();

export function getTasks() {
    return tasks;
}

export function addTask(title) {
    if (!title || title.trim() === '') {
        alert('Please enter a task.');
        return null;
    }
    
    const newTask = {
        id: Date.now(),
        title: title.trim(),
        completed: false,
        createdAt: new Date().toLocaleDateString()
    };
    
    tasks.push(newTask);
    saveTasks(tasks);
    return newTask;
}

export function deleteTask(taskId) {
    tasks = tasks.filter(task => task.id !== taskId);
    saveTasks(tasks);
    return tasks;
}

export function editTask(taskId, newTitle) {
    const task = tasks.find(t => t.id === taskId);
    if (task && newTitle.trim()) {
        task.title = newTitle.trim();
        saveTasks(tasks);
        return task;
    }
    return null;
}

export function toggleTaskCompletion(taskId) {
    const task = tasks.find(t => t.id === taskId);
    if (task) {
        task.completed = !task.completed;
        saveTasks(tasks);
        return task;
    }
    return null;
}

export function setTasks(newTasks) {
    tasks = newTasks;
    saveTasks(tasks);
}

export function clearAllTasks() {
    tasks = [];
    saveTasks(tasks);
}