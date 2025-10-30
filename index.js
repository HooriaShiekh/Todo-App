var newtask = document.getElementById("newtask");
var task = document.getElementById("task");

////add task button

function addTask(){
if( newtask.value === ""){
alert("please Enter you task")
}else{
// li create kro
    var li = document.createElement("li");

    // div create kro
    var div = document.createElement("div");


// class ka name diya
    div.className = "taskitem";

    var tasktext = document.createElement("span");
    tasktext.innerText = newtask.value;

///////delete button create kro
var deletebtn = document.createElement("button");
deletebtn.innerText = "Delete";
deletebtn.className = "deletebtn";
deletebtn.onclick = function (){
    task.removeChild(li);

}


var editbtn = document.createElement("button");
editbtn.innerText= "Edit";
editbtn.className = "editbtn";
editbtn.onclick = function (){
    newtask.value = tasktext.innerText;
    task.removeChild(li);
}

    // div ke andar text aur button daal do
div.appendChild(tasktext);
div.appendChild(deletebtn);

div.appendChild(editbtn);
li.appendChild(div);
task.appendChild(li);

newtask.value = "";



 

}
}

///// enter press krne pr bhi add ho jaye
newtask.addEventListener("keypress", function(event){
    if(event.key === "Enter"){
        addTask();
    }
})



///// sab delete krne ka button
function deleteAllTasks(){
    task.innerHTML = "";
}