// import { createClient } from '@supabase/supabase-js'
// Create a single supabase client for interacting with your database
const Supabase = window.supabase.createClient("https://qqzziiipzcevvpdrnmvg.supabase.co", "sb_publishable_F2IUjxMe_2vfotPEhNbVPw_iTgSzbHx")
const signup = document.getElementById('signup')
const signin = document.getElementById('signin')

const signin_link = document.getElementById('signin_link');
signin_link.addEventListener('click',()=>{
    signup.classList.add('hidden');
    signin.classList.remove('hidden');
})

const signup_link = document.getElementById('signup_link');
signup_link.addEventListener('click',()=>{
    signup.classList.remove('hidden');
    signin.classList.add('hidden');
})

document.getElementById("signup_submit").addEventListener('click', async (e)=>{
    e.preventDefault();
    let email = document.getElementById('signup_email').value;
    let password = document.getElementById('signup_password').value;
    let username = document.getElementById('signup_username').value;
    let phone = document.getElementById('signup_phone').value;
    let signup_message = document.getElementById('signup_message')

    try{
        const { data, error} = await Supabase.auth.signUp({email,password,
            options:{
                data:{
                    display_name:username,
                    Phone:phone,
                }
            }
        })  
        if(error==null){
            signup_message.textContent="Register Successfully"
            signup_message.style.color="green"
        }
        else if(error.message=="User already registered"){
            signup_message.textContent=error.message;
            signup_message.style.color="red";
        }else if(error.code=="weak_password"){
            signup_message.textContent=error.message;
            signup_message.style.color="red";
        }
        else{
            signup_message.textContent=`${error.message}`
            signup_message.style.color="red";
        }
        document.getElementById('signup_email').value="";
        document.getElementById('signup_password').value="";
        document.getElementById('signup_username').value="";
        document.getElementById('signup_phone').value="";
    }catch(err){
        console.log(err)
    }
})

signin.addEventListener('submit', async (e)=>{
    e.preventDefault();
    let email = document.getElementById('signin_email').value;
    let password = document.getElementById('signin_password').value;
    let signin_message = document.getElementById('signin_message')
    
    try{
        const { data, error} = await Supabase.auth.signInWithPassword({email,password})
        if(error){
            signin_message.textContent=error.message
            signin_message.style.color="red"
        }
        else{
            console.log(data.user)
            signin_message.textContent=""
            signin_message.style.color="none"
        }
         document.getElementById('signin_email').value="";
         document.getElementById('signin_password').value="";
    }catch(e){
        console.log(e)
    }
})