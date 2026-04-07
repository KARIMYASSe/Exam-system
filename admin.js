import Questions from "./api.js"

let ques = document.getElementById("Question")
let options1 = document.getElementById("options1")
let options2 = document.getElementById("options2")
let options3 = document.getElementById("options3")
let options4 = document.getElementById("options4")
let answer = document.getElementById("answer")
let submit = document.getElementById("submit")
let form = document.getElementById("form")
let add = document.getElementById("add")
let show = document.getElementById("show")
let task = document.getElementById("task")
let Update_form = document.getElementById("Update_form")
let btn_update = document.getElementById("btn_update")
let UpdateQuestion = document.getElementById("UpdateQuestion")
let update1 = document.getElementById("update1")
let update2 = document.getElementById("update2")
let update3 = document.getElementById("update3")
let update4 = document.getElementById("update4")
let update_answer = document.getElementById("updateanswer")

let state = false

try {
    form.style.display="none"
    Update_form.style.display="none"
    add.addEventListener("click",()=>{
        if(!state){
            state=true
            form.style.display="block"
        }else{
            state = false
            form.style.display="none"
        }
    })

    show.addEventListener("click",()=>{
        let view = Array.isArray(Questions)?Questions:[]
        view.forEach((item)=>{
            task.innerHTML+=`
            <div>
            <p>${item.questions}</p>
            </div>
            `
            item.options.forEach((radio)=>{
                task.innerHTML+=`
                
                <label><input type="radio" name="${item.id}" value="${radio}">${radio}</label>
                `
            })
            task.innerHTML+=`
            <p>${item.answer}</p>
            <button type="button" class="Update" data-id="${item.id}">Update</button>
            <button class="Delete" data-id="${item.id}" >Delete</button>
            `
            
        })
        update_Data()
        Delete()
    })
  function update_Data(){
      let Update = document.querySelectorAll(".Update")
   Update.forEach((btn)=>{
    btn.addEventListener("click",async()=>{
        Update_form.style.display="block"
        console.log(btn.dataset.id);
        let id = btn.dataset.id
        if(id===Questions[id-1].id){
            let response = await fetch(`http://localhost:3000/exam/${Questions[id-1].id}`)
            let data = await response.json()
            console.log(data);
             UpdateQuestion.value = data.questions
              update1.value = data.options[0]
                update2.value = data.options[1]
                update3.value = data.options[2]
                update4.value = data.options[3]
                update_answer.value = data.answer
            task.innerHTML = `
             <p>${data.questions}</p>
             <label><input type="radio" name="${data.id}" value="${data.options}">${data.options}</label>
             <p>${data.answer}</p>
            `
            
        }
        
        btn_update.addEventListener("click",async(e)=>{
            e.preventDefault()
            let update_Res = await fetch(`http://localhost:3000/exam/${Questions[id-1].id}`,{
                method:"PATCH",
                headers:{'content-type':'application/json'},
                body:JSON.stringify({
                    id:Questions.length+1,
                     questions:UpdateQuestion.value,
                    options:[update1.value,
                    update2.value,
                    update3.value,
                    update4.value,
                    ],
                    answer:update_answer.value

                })
            })
            let update_Dat = await update_Res.json()
            alert("updated succesfully")
            console.log(update_Dat);
            
    })

        
    })
    

   })

  }


  function Delete(){
        let Delete = document.querySelectorAll(".Delete")
        Delete.forEach((btn)=>{
            btn.addEventListener("click",async()=>{
                console.log(btn.dataset.id);
                 let id = btn.dataset.id
        if(id===Questions[id-1].id){
                const res = await fetch(`http://localhost:3000/exam/${Questions[id-1].id}`,{
            method:"delete",
        
        })
        const data = await res.json()
        alert("delete succefully")
        console.log(data);
        
    }
                
            })
        })
    }



    submit.addEventListener("click",async(e)=>{
        e.preventDefault()

        const res = await fetch("http://localhost:3000/exam",{
            method:"post",
            headers:{'content-type':'application/json'},
            body:JSON.stringify({
                id:(Questions.length+1).toString(),
                questions:ques.value,
                options:[options1.value,
                options2.value,
                options3.value,
                options4.value,
                ],
                answer:answer.value,
            })
            
        
        })
        const data = await res.json()
        alert("Question is added successfully")
        console.log(data);
    })
    
} catch (error) {
    
}