// Carrega as tarefas quando a página abre
window.onload = function() {
    loadTasks();
};

function addTask() {
    const input = document.getElementById('taskInput');
    const taskText = input.value.trim();

    if (taskText === '') {
        alert('Adicione uma Tarefa!');
        return;
    }

    // Pega as tarefas salvas
    let tasks = getTasks();
    
    // Adiciona a nova tarefa
    tasks.push(taskText);
    
    // Salva no localStorage
    saveTasks(tasks);
    
    // Adiciona na tela
    createTaskElement(taskText, tasks.length - 1);
    
    input.value = '';
}

function createTaskElement(taskText, index) {
    const li = document.createElement('li');
    li.textContent = taskText;

    const deleteBtn = document.createElement('button');
    deleteBtn.textContent = '🗑️ deletar';
    deleteBtn.onclick = function() {
        deleteTask(index);
    };

    li.appendChild(deleteBtn);
    document.getElementById('taskList').appendChild(li);
}

function deleteTask(index) {
    let tasks = getTasks();
    tasks.splice(index, 1);
    saveTasks(tasks);
    loadTasks();
}

function getTasks() {
    const tasks = localStorage.getItem('tasks');
    return tasks ? JSON.parse(tasks) : [];
}

function saveTasks(tasks) {
    localStorage.setItem('tasks', JSON.stringify(tasks));
}

function loadTasks() {
    const taskList = document.getElementById('taskList');
    taskList.innerHTML = '';
    
    const tasks = getTasks();
    tasks.forEach((task, index) => {
        createTaskElement(task, index);
    });
}