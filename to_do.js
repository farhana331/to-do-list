let button = document.getElementById("add");
let list = document.getElementById("list");

window.addEventListener("load", loadTasks);

button.addEventListener("click",()=>{
    const task = document.getElementById("indextxt").value;
    if(task === "") 
        {
            alert("Enter a task!");
            return;
        }

    addToTask(task);
    saveToTask(task)

    document.getElementById("indextxt").value = "";

})

function addToTask(task){
    const li = document.createElement("li");
    li.innerHTML = `${task} <button class="btn"> Delete </button>`;
    list.append(li);
    
    li.querySelector(".btn").addEventListener("click", ()=>
    {
      li.remove();
      deleteTask(task);
    })

}

function saveToTask(task){
    let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
    tasks.push(task);
    console.log("Updated tasks",tasks);
    localStorage.setItem("tasks", JSON.stringify(tasks))
}

function deleteTask(task)
{
    let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
    tasks = tasks.filter(t=> t !== task);
    list.innerHTML = "";
    localStorage.setItem("tasks", JSON.stringify(tasks));

}
function loadTasks()
{
    let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
    tasks.forEach(t =>addToTask(t));
}