let addbutton = document.getElementById("todoAddButton");
let inputtext = document.getElementById("todoName");
let clearbutton = document.getElementById("clearButton");   
let todocontainer = document.getElementById("todoContainer");






addbutton.addEventListener("click", function(){
    let paragraph = document.createElement("li");
    paragraph.classList.add('paragraph-styling');
    todocontainer.appendChild(paragraph);
    paragraph.innerHTML = inputtext.value;
    inputtext.value="";
    paragraph.addEventListener("click", function(){
        paragraph.style.textDecoration = "line-through";});
    paragraph.addEventListener("dblclick", function(){
        todocontainer.removeChild(paragraph);});
    clearbutton.addEventListener("click", function(){
        todocontainer.removeChild(paragraph);
    })
    
});
