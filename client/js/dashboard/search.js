import { getTasks } from './tasks.js';

export function searchTasks(query) {
    const tasks = getTasks();
    
    if (!query || query.trim() === '') {
        return tasks;
    }
    
    const searchText = query.toLowerCase().trim();
    return tasks.filter(task => 
        task.title.toLowerCase().includes(searchText)
    );
}