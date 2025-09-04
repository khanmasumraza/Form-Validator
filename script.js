let nameInp =document.getElementById("nameInp")
let emailInp=document.getElementById("emailInp")
let passInp=document.getElementById("passInp")
let confirmInp=document.getElementById("confirmInp")
let button=document.getElementById("but")
let form=document.getElementById("form")

form.addEventListener("submit",function(e){
e.preventDefault();

if(nameInp.value===""){
    alert("Enter name");
    return;
}
else{

}
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

if(emailInp.value===""){
        alert("Enter email");
        return;
}


else if (!emailPattern.test(emailInp.value)){
    alert("Enter valid email");
    return;
}

const passPattern = /^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d]{6,}$/;

if(passInp.value===""){
    alert("Enter password");
    return;
}
else if(!passPattern.test(passInp.value)){
alert("Enter valid password");
return;
}

if(confirmInp.value===""){
alert("Confirm your password");
return;
}

else if(confirmInp.value!==passInp.value){
    alert("Password does not match");
    return;
}

    alert("Form submit succesfully")
    return;
    
form.reset();
})