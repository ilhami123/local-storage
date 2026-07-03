let addbutton = document.getElementById("todoAddButton");
let inputtext = document.getElementById("todoName");
let clearbutton = document.getElementById("clearButton");   
let todocontainer = document.getElementById("todoContainer");
let firstcardbody = document.getElementById("cardBody");
let secondcardbody = document.getElementById("cardBody2");




//addbutton.addEventListener("click", function(){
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
//});


runeEvents();

function runEvents(){
    form.addEventListener("submit", addtodo);


}
function addtodo(e){
    const addinput= inputtext.value.trim();
    if (addinput === ""|| addinput === null) {
        alert("Lütfen bir değer giriniz");
    }else{
        addtodotoui(addinput);
    }

    
    //arayüz ekleme
    //localstorage ekleme
    e.preventDefault();

}

function addtodotoui(newtodo){ 



    const li=document.createElement("li");
    li.className="list-group-item d-flex justify-content-between";
    li.textContent=newtodo;

    const a=document.createElement("a");
    a.href="#";
    a.className="delete-item";

    const i=document.createElement("i");
    i.className="fa fa-remove";

    a.appendChild(i);
    li.appendChild(a);
    firstcardbody.appendChild(li);

    addinput.value="";

}
