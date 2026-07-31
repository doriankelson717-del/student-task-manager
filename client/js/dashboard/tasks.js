// import { loadTasks, saveTasks } from './storage.js';

let tasks = [];

export async function getTasks() {
    try {
    const response = await fetch("http://localhost:39000/tasks");

    if(!response.ok) {
        throw new Error("Failed yo load tasks");
    }

    tasks = await response.json();
    return tasks;

    } catch (error) {
        console.log("Error loading tasks",error);
        return [];
    }
}

export async function addTask(title) {
    if (!title || title.trim() === '') {
        alert('Please enter a task.');
        return null;
    }

    try {
        const response = await fetch("http://localhost:39000/tasks", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                title: title.trim(),
                dueDate: null,
                completed: false
            })
        });

        if (!response.ok) {
            throw new Error("Failed to create task");
        }

        return await response.json();
    } catch (error) {
        console.log(error);
        return null;
    }
}

export async function deleteTask(taskId) {
    try {
        const response = await fetch(`http://localhost:39000/tasks/${taskId}`, {
            method: "DELETE"
        });

        if (!response.ok) {
            throw new Error("Failed to delete tasks");
        }

        return await response.json();
    } catch (error) {
        console.log(error);
        return null;
    }
}

export async function editTask(taskId, newTitle) {
    const task = tasks.find(t => t.id === taskId);

    if (!task) return null;

    try {
        const response = await fetch(`http://localhost:39000/tasks/${taskId}`,{
            method: "PUT",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                title: newTitle,
                dueDate: task.dueDate,
                completed: task.completed
            })
        });

        if (!response.ok) {
            throw new Error("Failed to update task");
        }

        task.title = newTitle;

        return await response.json();
    } catch (error) {
        console.log(error);
        return null;
    }
}

export async function toggleTaskCompletion(taskId) {
    const task = tasks.find(t => t.id === taskId);
    
    if(!task) return null;

    try {
        const response = await fetch(`http://localhost:39000/tasks/${taskId}`, {
            method: "PUT",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                title: task.title,
                dueDate:task.dueDate,
                completed: !task.completed
            })
        });

        if (!response.ok) {
            throw new Error("Failed to update task")
        }

        const updateTask = await response.json();

        task.completed = !task.completed;

        return updateTask;
    } catch (error) {
        console.error(error);
        return null;
    }
}

export function setTasks(newTasks) {
    tasks = newTasks;
    saveTasks(tasks);
}

export function clearAllTasks() {
    tasks = [];
    saveTasks(tasks);
}