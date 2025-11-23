

function logIn(){
    var email = document.getElementById('user_email').value;
    var password = document.getElementById('user_password').value;

    var localemail = localStorage.getItem('email')
    var localpass = localStorage.getItem('password')

    if( email == localemail && password == localpass){
        alert('Login Success')
    }else(
        alert('Try Again !')
    )
location.href="../../index.html";
}