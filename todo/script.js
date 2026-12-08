const Add = document.getElementById('Add')
const todo_list= document.getElementById('all_tasks')

const all_tasks = [];
let tasks = document.getElementById('tasks')

tasks.addEventListener('keydown',(e)=>{
    if(e.key==='Enter'){
        if(tasks!=" "){
            all_tasks.push(tasks.value);

            const div = document.createElement('div')
            div.classList='list_container'
            
            const p = document.createElement('p')
            p.textContent=tasks.value;
            
            const span = document.createElement('span')
            const noncomplited = document.createElement('button')
            noncomplited.classList = 'button not_done'
            noncomplited.textContent='✕'
            let value=true;
            noncomplited.addEventListener('click',()=>{
                if(value){
                    p.style.backgroundColor="rgba(211, 109, 109, 0.3)"
                    p.style.textDecorationLine="line-through"
                    p.style.width="5%"
                    p.style.height="5vh"
                    value=false;
                }else{
                    p.style.backgroundColor="white"
                    p.style.textDecorationLine="none"
                    value=true;
                }
            })
            
            const done = document.createElement('button')
            done.classList='button done'
            done.textContent='✓'
            done.addEventListener('click',()=>{
                p.style.backgroundColor="rgba(88, 212, 109, 0.3)"
                p.style.width="5%"
                p.style.height="5vh"
            })
            
            const edit = document.createElement('button')
            edit.classList='button done'
            edit.textContent='🖊'
            edit.addEventListener('click',()=>{
                    p.setAttribute("contenteditable","true")
                    span.removeChild(edit)
                    span.removeChild(remove)
                    span.removeChild(noncomplited)
                    span.removeChild(done)
                    span.appendChild(update)
            })
        
            const update = document.createElement('button')
            update.textContent="UPDATE"
            update.style.backgroundColor="blue"
            update.classList="button"
            update.addEventListener('click',()=>{
                p.setAttribute("contenteditable","false")
                span.removeChild(update)
                span.append(noncomplited,done,edit,remove)
            })
            
        const remove = document.createElement('button')
        remove.classList='button remove'
        remove.textContent='🗑️'
        remove.addEventListener('click',()=>{
            div.remove(p,span)
        })
        
        span.append(noncomplited,done,edit,remove)
        div.append(p,span)
        todo_list.insertAdjacentElement('beforeend',div)
        console.log('done')
        document.getElementById('tasks').value="";
    }
    }})
    
    Add.addEventListener('click',function(e){
        let tasks =  document.getElementById('tasks').value
    if(tasks!=" "){
        all_tasks.push(tasks.trim());
       
        const div = document.createElement('div')
        div.classList='list_container'
        
        const p = document.createElement('p')
        p.textContent=tasks;
        
        const span = document.createElement('span')
        const noncomplited = document.createElement('button')
        noncomplited.classList = 'button not_done'
        noncomplited.textContent='✕'

        let value=true;
        noncomplited.addEventListener('click',()=>{
            if(value){
                p.style.backgroundColor="rgba(211, 109, 109, 0.3)"
                p.style.textDecorationLine="line-through"
                p.style.width="5%"
                p.style.height="5vh"
                value=false;
            }else{
                p.style.backgroundColor="white"
                p.style.textDecorationLine="none"
                value=true;
            }
        })
        
        const done = document.createElement('button')
        done.classList='button done'
        done.textContent='✓'
        done.addEventListener('click',()=>{
            p.style.backgroundColor="rgba(88, 212, 109, 0.3)"
            p.style.width="5%"
            p.style.height="5vh"
        })

        
        const edit = document.createElement('button')
        edit.classList='button edit'
        edit.textContent='🖊'
        edit.addEventListener('click',()=>{
                p.setAttribute("contenteditable","true")
                span.removeChild(edit)
                span.removeChild(remove)
                span.removeChild(noncomplited)
                span.removeChild(done)
                span.appendChild(update)
        })
        
        const update = document.createElement('button')
        update.textContent="UPDATE"
        update.style.backgroundColor="blue"
        update.classList="button"
        update.addEventListener('click',()=>{
              p.setAttribute("contenteditable","false")
              span.removeChild(update)
              span.append(noncomplited,done,edit,remove)
        })

        const remove = document.createElement('button')
        remove.classList='button remove'
        remove.textContent='🗑️'
        remove.addEventListener('click',()=>{
            div.remove(p,span)
        })
        
        span.append(noncomplited,done,edit,remove)
        div.append(p,span)
        todo_list.insertAdjacentElement('beforeend',div)
        document.getElementById('tasks').value=" ";
    }
    

})

