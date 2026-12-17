function send2form(){
    let age=document.getElementById("age").value
    if (age<18){
        alert("underage")
    }else if(age>100){
        alert("maris")
    }else{
        alert("fine")
    }
}
