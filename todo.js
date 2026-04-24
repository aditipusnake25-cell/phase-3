let addBtn = document.getElementById("addBtn");
let resetBtn = document.getElementById("resetBtn");
let taskInput = document.getElementById("taskInput");

addBtn.addEventListener("click", () => {
    let value = taskInput.value;

    if (value != "") {

        let ul = document.getElementById("taskList");
        let li = document.createElement("li");

        li.innerText = value + " ";

        let deleteBtn = document.createElement("button");
        deleteBtn.textContent = "delete";

        deleteBtn.addEventListener("click", () => {
            let result = confirm("Do you really want to delete task")
            if(result){
                li.remove()
                alert(" Task is deleted");
            }else{
                alert("Task is not deleted");
            }
        });

        li.append(deleteBtn);

        ul.append(li);
        resetBtn.style.display="block"

        taskInput.value = "";

    } else {
        alert("Add the task first");
    }
});

resetBtn.onclick=()=>{
    let ul = document.getElementById("taskList");
    let result= confirm("Are you sure to remove this tasks?") 
    if(result){
        ul.innerHTML="";
        resetBtn.style.display="none"
    }
}