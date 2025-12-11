function vote(){
    var name = document.getElementById("name").value;
    var age = document.getElementById("age").value;
    if(age>18){
    par.innerHTML = "you are eligible"
    }else{
    par.innerHTML = "You are still a child😊"
    }
}