const signin_form = document.getElementById('signin_text').addEventListener('click',()=>{
        console.log("signin clicked")
        let signup_form = document.getElementById('signup').setAttribute('style','display:none')
        let signin_form = document.getElementById('signin').removeAttribute('style')
});


const signup_form = document.getElementById('signup_text').addEventListener('click',()=>{
         console.log("signup clicked")
        let signup_form = document.getElementById('signup').removeAttribute('style')
        let signin_form = document.getElementById('signin').setAttribute('style','display:none')
})

const users = [];

const signup = document.getElementById('signup').addEventListener('submit', (e)=>{
        e.preventDefault();
        let message = document.querySelector('.message')
        let username = document.getElementById('signup_username').value;
        let password = document.getElementById('signup_password').value;

        if(users.some(user=>user.username==username)||username==""){
                message.textContent=username==""?"Enter a valid username":"The Username Already Exists"
                message.setAttribute('style','color:red');
                document.getElementById('signup_username').value="";
                document.getElementById('signup_password').value="";
                return;
        }

        users.push({username,password})


        localStorage.setItem('users',JSON.stringify(users));
        message.textContent="Register! Successfully"
        message.setAttribute('style','color:green')
        document.getElementById('signup_username').value="";
        document.getElementById('signup_password').value="";
        console.log(users)
})

const signin = document.getElementById('signin').addEventListener('submit',(e)=>{
        e.preventDefault();
        let message = document.querySelector('#message')
        let username=document.getElementById('signin_username').value;
        let password=document.getElementById('signin_password').value;

       const allusers = JSON.parse(localStorage.getItem('users'))

       const check = allusers.find(user=>user.username==username&&user.password==password)
       console.log(check)

       if(check){
                console.log(1)
                localStorage.setItem('loggedInUser',username);
                message.textContent=`Welcome Back ${username}!`
                message.setAttribute('style','color:blue')
       }
       else{
                console.log(2)
                message.textContent="Invalid username or password";
                message.setAttribute('style','red')
       }

})












