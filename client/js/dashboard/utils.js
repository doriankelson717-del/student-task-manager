export function generateId() {
    return Date.now() + Math.floor(Math.random() * 1000);
}

export function formatDate(date) {
    return new Date(date).toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'short',
        day: 'numeric'
    });
}