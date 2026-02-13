// DOM Elements
const taskInput = document.getElementById('taskInput');
const addBtn = document.getElementById('addBtn');
const taskList = document.getElementById('taskList');

// Event Listener for Add Button
addBtn.addEventListener('click', addTask);

// Allow pressing Enter key to add task
taskInput.addEventListener('keypress', function(e) {
    if (e.key === 'Enter') {
        addTask();
    }
});

// Function to add a new task
function addTask() {
    const taskText = taskInput.value.trim();
    
    if (taskText === '') {
        alert('Please enter a task!');
        return;
    }
    
    // Create task item
    const taskItem = document.createElement('li');
    taskItem.className = 'task-item';
    
    // Create task text span
    const taskTextSpan = document.createElement('span');
    taskTextSpan.className = 'task-text';
    taskTextSpan.textContent = taskText;
    
    // Create delete button
    const deleteBtn = document.createElement('button');
    deleteBtn.className = 'delete-btn';
    deleteBtn.textContent = 'Delete';
    
    // Add click event to toggle complete
    taskItem.addEventListener('click', function(e) {
        if (e.target !== deleteBtn) {
            taskItem.classList.toggle('completed');
        }
    });
    
    // Add click event to delete button
    deleteBtn.addEventListener('click', function() {
        taskItem.remove();
    });
    
    // Append elements to task item
    taskItem.appendChild(taskTextSpan);
    taskItem.appendChild(deleteBtn);
    
    // Add task to list
    taskList.appendChild(taskItem);
    
    // Clear input field
    taskInput.value = '';
    taskInput.focus();
}

// Add some sample tasks on load
window.addEventListener('DOMContentLoaded', function() {
    const sampleTasks = ['Learn JavaScript', 'Build a To-Do App', 'Practice DOM manipulation'];
    
    sampleTasks.forEach(taskText => {
        const taskItem = document.createElement('li');
        taskItem.className = 'task-item';
        
        const taskTextSpan = document.createElement('span');
        taskTextSpan.className = 'task-text';
        taskTextSpan.textContent = taskText;
        
        const deleteBtn = document.createElement('button');
        deleteBtn.className = 'delete-btn';
        deleteBtn.textContent = 'Delete';
        
        taskItem.addEventListener('click', function(e) {
            if (e.target !== deleteBtn) {
                taskItem.classList.toggle('completed');
            }
        });
        
        deleteBtn.addEventListener('click', function() {
            taskItem.remove();
        });
        
        taskItem.appendChild(taskTextSpan);
        taskItem.appendChild(deleteBtn);
        
        taskList.appendChild(taskItem);
    });
});
