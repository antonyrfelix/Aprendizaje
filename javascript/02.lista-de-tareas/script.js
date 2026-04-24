const input = document.querySelector('.input-task')
const btnAdd = document.querySelector('.btn-add')
const listTask = document.querySelector ('.list-task')

btnAdd.addEventListener('click', function(){
    if(input.value === ""){

    }else{
        const task = document.createElement('li')
        task.textContent = input.value
        task.classList.add('task')
        const btnDelete = document.createElement ('button')
        btnDelete.innerHTML = '<i class="fa-solid fa-xmark"></i>'
        btnDelete.classList.add('btn-eliminar')
        btnDelete.addEventListener('click', function(){
            task.remove()
        })
        task.appendChild(btnDelete)
        const btnComplete = document.createElement('button')
        btnComplete.innerHTML = '<i class="fa-solid fa-check"></i>'
        btnComplete.addEventListener ('click', function(){
            task.style.textDecoration = "line-through"
        })
        btnComplete.classList.add('btn-completar')
        task.appendChild(btnComplete)
        listTask.appendChild(task)
        input.value = ""
    }

})