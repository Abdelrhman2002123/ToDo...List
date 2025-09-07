let addButton = document.getElementById('add-button');
let todoContainer = document.getElementById('todo-container');
let todoInput = document.getElementById('todo-input');

window.addEventListener("DOMContentLoaded", loadTodos);

// Add Todo Task 
addButton.addEventListener("click", () => {
    if (todoInput.value.trim() === "") {
        alert("Please Enter some Text");
        return;
    }

    createTodoElement(todoInput.value);
    saveTodos();

    todoInput.value = '';
});

//Create Todo Task
function createTodoElement(text, completed = false) {
    let todo = document.createElement('div');
    todo.classList.add('todo');
    if (completed) todo.classList.add('completed');

    let li = document.createElement('li');
    li.innerText = text;
    todo.appendChild(li);

    let checkButton = document.createElement('button');
    checkButton.classList.add('todo-check');
    checkButton.innerHTML = '<i class="fa-solid fa-check"></i>';
    todo.appendChild(checkButton);

    let deleteButton = document.createElement('button');
    deleteButton.classList.add('todo-delete');
    deleteButton.innerHTML = '<i class="fa-solid fa-circle-minus"></i>';
    todo.appendChild(deleteButton);

    todoContainer.appendChild(todo);
}

// (check + delete)
todoContainer.addEventListener('click', (e) => {
    let deleteBtn = e.target.closest('.todo-delete');
    let checkBtn = e.target.closest('.todo-check');

    if (deleteBtn) {
        deleteBtn.parentElement.remove();
        saveTodos();
    }

    if (checkBtn) {
        let item = checkBtn.parentElement;
        item.classList.toggle('completed');
        saveTodos();
    }
});

// Save Data localStorage 
function saveTodos() {
    let todos = [];
    document.querySelectorAll('.todo').forEach(todo => {
        todos.push({
            text: todo.querySelector('li').innerText,
            completed: todo.classList.contains('completed')
        });
    });
    localStorage.setItem('todos', JSON.stringify(todos));
}

// load Data localStorage
function loadTodos() {
    let todos = JSON.parse(localStorage.getItem('todos')) || [];
    todos.forEach(todo => {
        createTodoElement(todo.text, todo.completed);
    });
}
