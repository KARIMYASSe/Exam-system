import Questions from "./api.js"

class Quize{
    constructor(question){
        this.question = Array.isArray(question)? question:[]
        this.task = document.querySelector(".task")
        this.next = document.getElementById("next")
        this.pervios = document.getElementById("pervios")
        this.result = document.getElementById("result")
        this.submit = document.getElementById("submit")
        this.counttime = document.getElementById("counttime")
        this.count = 0
        this.ans = {}
        this.time_Exam=10
        if(question.length===0){
            alert("there are no Data")
        }else{
            this.render()
            this.startTime()
        }
        this.event()
    }
    render(){
        let ques = this.question[this.count]
        console.log(ques);
        
        this.task.innerHTML+=`
        <p>${ques.questions}</p>
        `
        ques.options.forEach((item)=>{
            this.task.innerHTML+=`
            <label><input type="radio" name="q${ques.id}" value="${item}">${item}</label>
            `
        })
        this.rightAnswer()
    }
    event(){
        this.next.addEventListener("click",()=>{
            if(this.count<this.question.length-1){
                ++this.count
            this.task.innerHTML=""
            this.render()
            }else{
                alert("finish")
            }
        })
        this.pervios.addEventListener("click",()=>{
            if(this.count>0){
                --this.count
                this.task.innerHTML=""
                this.render()
            }else{
                alert("this the first ques")
            }
        })
        this.submit.addEventListener("click",()=>{
            alert("your degree is : "+ Object.keys(this.ans).length)
            clearInterval(this.countDouwn)
            this.finishExam()
        })
    }
    rightAnswer(){
        let ques = this.question[this.count]
        let choose = document.querySelectorAll(`input[name=q${ques.id}]`)
        console.log(this.ans);
        choose.forEach((radio)=>{
            radio.addEventListener("change",()=>{
                // console.log(radio.value);
                if(radio.value===ques.answer){
                    console.log("yaeeeeeeeeee");
                     this.ans[ques.id]=radio.value
                     console.log(this.ans);
                     
                   
                }else{
                    console.log("Npppppp");
                    delete this.ans[ques.id]
                    console.log(this.ans);
                }
                
            })
        })
        
    }
    startTime(){
        this.countDouwn = setInterval(()=>{
            this.time_Exam--
            let min = Math.floor(this.time_Exam/60)
            console.log(min);
            let sec = this.time_Exam%60
            console.log(sec);
            this.counttime.textContent=`You Have=> ${min} : ${sec<10?"0":""}${sec}`
            if(this.time_Exam<=0){
                clearInterval(this.countDouwn)
                this.finishExam()

            }
            
        },1000)
    }
    finishExam(){
        this.result.style.display="block"
        let total = Object.keys(this.ans).length
        
        this.result.innerHTML=`
        <p>Hi ${localStorage.getItem("name")}</P>
        <p>Your Degree is : ${total} / ${this.question.length}</P>
        `
        if(total <= 4){
         this.result.innerHTML+=`
         <p> opps you fail try agein later</p>
         `
        }else if(total <=6){
          this.result.innerHTML+=`
         <p> yor grad is Good</p>
         `
        }else if(total <=9){
           this.result.innerHTML+=`
          <p> your Grad is very Good</p>
         `
        }else{
          this.result.innerHTML+=`
         <p>Your Grad is excillent</p>
          `
        }
        
    }
}

const ques = new Quize(Questions)







