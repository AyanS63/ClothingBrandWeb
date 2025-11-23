function signUp(){
var uname = document.getElementById('user_name').value;
var uemail = document.getElementById('user_email').value;
var upass = document.getElementById('user_password').value;

if(uname == "" || uemail == "" || upass == ""){
    var errorSpan = document.getElementById('error');
    errorSpan.innerText = "Please fill all fields";
    errorSpan.style.display = "inline";
}else{
    localStorage.setItem('name',uname);
    localStorage.setItem('email',uemail);
    localStorage.setItem('password',upass);

location.href = "./login/login.html";
}



}