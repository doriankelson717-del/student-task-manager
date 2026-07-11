import { getTasks, setTasks } from './tasks.js';

let currentFilter = 'all';

export function filterTasks(filterType) {
    const tasks = getTasks();
    let filtered = [];
    
    switch(filterType) {
        case 'completed':
            filtered = tasks.filter(task => task.completed);
            break;
        case 'pending':
        case 'incomplete':
            filtered = tasks.filter(task => !task.completed);
            break;
        case 'all':
        default:
            filtered = tasks;
            break;
    }
    
    currentFilter = filterType;
    return filtered;
}

export function getCurrentFilter() {
    return currentFilter;
}