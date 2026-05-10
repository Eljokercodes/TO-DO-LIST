let theInput = document.querySelector('.add-task input');
let theAddButton = document.querySelector(".add-task  .plus");
let tasksContainer = document.querySelector(".tasks-content");

let tasksCount = document.querySelector('.task-counts span');
let tasksCompleted = document.querySelector('.task-completed span');

// focus on input field + load tasks
window.onload = function () {
    theInput.focus();
    loadTasksFromLocalStorage();
}

// adding the task
theAddButton.onclick = function () {

    if (theInput.value === '') {
        console.log('no value');
    } else {

        let noTasksMsg = document.querySelector('.no-tasks-messages');

        if (document.body.contains(noTasksMsg)) {
            noTasksMsg.remove();
        }

        createTaskElement(theInput.value, false);

        addTaskToLocalStorage(theInput.value);

        theInput.value = '';
        theInput.focus();

        calculateTasks();
    }
}

// click events
document.addEventListener('click', function (e) {

    // delete task
    if (e.target.className == 'delete') {

        let taskText = e.target.parentNode.firstChild.textContent;

        e.target.parentNode.remove();

        deleteTaskFromLocalStorage(taskText);

        if (tasksContainer.childElementCount == 0) {
            createNoTasks();
        }
    }

    // finish task
    if (e.target.classList.contains('task-box')) {

        e.target.classList.toggle('finished');

        toggleTaskInLocalStorage(e.target.firstChild.textContent);
    }

    calculateTasks();
});

// create task element
function createTaskElement(text, completed) {
    let mainSpan = document.createElement('span');
    mainSpan.className = 'task-box';
    mainSpan.appendChild(document.createTextNode(text));

    if (completed) {
        mainSpan.classList.add('finished');
    }

    let deleteBtn = document.createElement('span');
    deleteBtn.className = 'delete';
    deleteBtn.appendChild(document.createTextNode('Delete'));

    mainSpan.appendChild(deleteBtn);

    tasksContainer.appendChild(mainSpan);
}

// create no tasks message
function createNoTasks() {
    let msgSpan = document.createElement('span');
    msgSpan.className = 'no-tasks-messages';
    msgSpan.appendChild(document.createTextNode('No Tasks To Show'));
    tasksContainer.appendChild(msgSpan);
}

// calculate tasks
function calculateTasks() {
    tasksCount.innerHTML = document.querySelectorAll('.tasks-content .task-box').length;
    tasksCompleted.innerHTML = document.querySelectorAll('.tasks-content .finished').length;
}

// ================= Local Storage =================

// get tasks
function getTasksFromLocalStorage() {
    let tasks = localStorage.getItem('tasks');
    return tasks ? JSON.parse(tasks) : [];
}

// add task
function addTaskToLocalStorage(taskText) {
    let tasks = getTasksFromLocalStorage();

    tasks.push({
        text: taskText,
        completed: false
    });

    localStorage.setItem('tasks', JSON.stringify(tasks));
}

// load tasks
function loadTasksFromLocalStorage() {
    let tasks = getTasksFromLocalStorage();

    if (tasks.length === 0) {
        createNoTasks();
    } else {
        tasks.forEach(task => {
            createTaskElement(task.text, task.completed);
        });
    }

    calculateTasks();
}

// delete task
function deleteTaskFromLocalStorage(taskText) {
    let tasks = getTasksFromLocalStorage();

    tasks = tasks.filter(task => task.text !== taskText);

    localStorage.setItem('tasks', JSON.stringify(tasks));
}

// toggle task
function toggleTaskInLocalStorage(taskText) {
    let tasks = getTasksFromLocalStorage();

    tasks.forEach(task => {
        if (task.text === taskText) {
            task.completed = !task.completed;
        }
    });

    localStorage.setItem('tasks', JSON.stringify(tasks));
}


theInput.addEventListener("keyup", function (e) {
    if (e.key === "Enter") {
        theAddButton.click();
    }
});