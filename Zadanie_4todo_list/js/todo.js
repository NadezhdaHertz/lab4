window.onload = function(){ 
    const input = document.querySelector('#newtask input');
    const addButton = document.querySelector('#push');
    const tasksContainer = document.querySelector('#tasks');

    addButton.onclick = function(){
        const value = input.value.trim();

        if(value.length === 0){
            alert("Пожалуйста, введите описание задачи!");
        } else {
            tasksContainer.innerHTML += `
                <div class="task">
                    <span id="taskname">
                        ${value}
                    </span>
                    <button class="delete" aria-label="Удалить задачу">
                        <svg class="icon-trash" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
                            <path d="M9 3V2a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v1h5v2H4V3h5zm2-1v1h2V2h-2zM6 7h12l-1 14a2 2 0 0 1-2 2H9a2 2 0 0 1-2-2L6 7zm4 3v9h2v-9h-2zm4 0v9h2v-9h-2z"/>
                        </svg>
                    </button>
                </div>
            `;

            // очищаем поле ввода
            input.value = "";

            // навешиваем обработчики удаления на все кнопки .delete
            const current_tasks = document.querySelectorAll(".delete");
            for(let i = 0; i < current_tasks.length; i++){
                current_tasks[i].onclick = function(){
                    this.parentNode.remove();
                }
            }
        }
    }
}
