const todoInput = document.querySelector("#todoInput")
const addBtn = document.querySelector("#addBtn")
const todos = document.querySelector("#todos")
const todoText = document.querySelector("#todoText")
const completed = document.querySelector("#completed")
const uncompleted = document.querySelector("#uncompleted")

const todoList = JSON.parse(localStorage.getItem("todos")) || []

const UI = ()=>{
    todos.innerHTML = ""
    todoList.forEach((todo,idx)=>{
        todos.innerHTML += `<li class="flex justify-between items-center border border-white p-2 rounded-md">
                    <div class="flex items-center gap-2">
                        <input type="checkbox" ${todo.isCompleted ? "checked" : ""} onchange="isCompleted(${idx})">
                        <p id="todoText" class="text-white" style="text-decoration: ${todo.isCompleted ? 'line-through' : 'none'}">${todo.todo}</p>
                    </div>
                    <div>
                        <button onclick="deleteTodo(${idx})" class="text-red-500 cursor-pointer">Delete</button>
                    </div>
                </li>`
    })
    let completedTodo=0
    let uncompletedTodo=0
    todoList.forEach((todo)=>{
        if(todo.isCompleted){
            completedTodo++
        }else{
            uncompletedTodo++
        }
    })
    completed.textContent=completedTodo
    uncompleted.textContent=uncompletedTodo
}

UI()

addBtn.addEventListener("click",()=>{
    todoList.push({
        todo:todoInput.value,
        isCompleted:false
    })
    localStorage.setItem("todos",JSON.stringify(todoList))
    UI()
    todoInput.value=""
})

const deleteTodo = (idx)=>{
    todoList.splice(idx,1)
    localStorage.setItem("todos",JSON.stringify(todoList))
    UI()
}

const isCompleted = (idx) => {
    const checkbox = event.target;
    todoList[idx].isCompleted = checkbox.checked;
    localStorage.setItem("todos", JSON.stringify(todoList));
    UI()
};