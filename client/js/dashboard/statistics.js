import { getTasks } from './tasks.js';

export async function updateStatistics() {
    const tasks = await getTasks();
    
    const totalCount = tasks.length;
    const completedCount = tasks.filter(task => task.completed).length;
    const pendingCount = totalCount - completedCount;

    const totalTasksEl = document.getElementById('total-tasks');
    const completedTasksEl = document.getElementById('completed-tasks');
    const pendingTasksEl = document.getElementById('pending-tasks');
    const progressBar = document.getElementById('progress-bar');
    const progressPercent = document.getElementById('progress-percentage');
    
    if (totalTasksEl) totalTasksEl.textContent = `Total Tasks: ${totalCount}`;
    if (completedTasksEl) completedTasksEl.textContent = `Completed: ${completedCount}`;
    if (pendingTasksEl) pendingTasksEl.textContent = `Pending: ${pendingCount}`;
    
    return { totalCount, completedCount, pendingCount};
}