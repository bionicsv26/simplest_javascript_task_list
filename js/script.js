'use strict'

const todoControl = document.querySelector('.todo-control')
const headerInput = document.querySelector('.header-input')
const todoList = document.querySelector('.todo-list')
const todoCompleted = document.querySelector('.todo-completed')

const saveToLocalStorage = (array) => {
    try {
        const toDoArray = JSON.stringify(array)
        localStorage.setItem('toDoArray', toDoArray)
    } catch (e) {
        console.warn(e);
    }
}

const loadFromLocalStorage = () => {
    try {
        const data = localStorage.getItem('toDoArray');
        return data ? JSON.parse(data) : [];
    } catch (e) {
        console.warn('Ошибка при загрузке из localStorage:', e);
        return [];
    }
}

let toDoData = loadFromLocalStorage() || []

const render = () => {

    todoList.innerHTML = ''
    todoCompleted.innerHTML = ''

    toDoData.forEach(function (item) {
        const li = document.createElement('li')
        li.classList.add('todo-item')
        li.innerHTML = `<span class="text-todo">${item.text}</span>
                        <div class="todo-buttons">
                            <button class="todo-remove"></button>
                            <button class="todo-complete"></button>
                        </div>`

        item.completed ? todoCompleted.append(li) : todoList.append(li)

        li.querySelector('.todo-remove').addEventListener('click', function () {
            toDoData = toDoData.filter((todo) => todo.id !== item.id)
            console.log(toDoData)
            render()
            saveToLocalStorage(toDoData)
        })
        li.querySelector('.todo-complete').addEventListener('click', function () {
            item.completed = !item.completed
            render()
            saveToLocalStorage(toDoData)
        })
    })

}

todoControl.addEventListener('submit', function (event) {
    event.preventDefault()

    const text = headerInput.value.trim()
    if (text !== '') {
        toDoData.push({
            id: crypto.randomUUID(),
            text: text,
            completed: false
        })
        headerInput.value = ''
        render()
        saveToLocalStorage(toDoData)
    }
})

render()