import Questions from "./api.js"

const task = document.querySelector(".task")
const next = document.getElementById("next")
const pervios = document.getElementById("pervios")
let result = document.getElementById("result")
let submit = document.getElementById("submit")
let counttime = document.getElementById("counttime")
let quesNum = document.getElementById("quesNum")


const Question_Data = Array.isArray(Questions)? Questions:[];

let count  = 0
let ans = {}
let time_Exam = 65

if(Question_Data.length ===0){
  task.innerHTML = `<p>No questions found!</p>`
}
else{
  render()
  startTimer()
  Show_Questions_Number()
}


function render(){
  task.innerHTML=""
  let ques = Question_Data[count]
  let answer = ques.answer

  task.innerHTML+=`
  <p>${ques.questions}</p>
  `
  ques.options.forEach((item)=>{
    let checked = answer===item?"checked":""
    let radio = `<label ><input type="radio" name="q${ques.id}" value="${item}">${item}</label>`
    task.innerHTML+= radio
    
  })
  RightAnswer()
  funushExam()
  updateSlide()
}

next.addEventListener("click",()=>{
  if(count< Question_Data.length-1){
    RightAnswer()

    ++count
  render()  
  }else{
    alert("this is a end Question")
  }
})
pervios.addEventListener("click",()=>{
  if(count>0){
    RightAnswer()

    --count
  render()
  }else{
    alert("this is a first Question")
  }
})

function RightAnswer(){
  const ques = Question_Data[count]
  let answer = ques.answer
  
 let inputs = document.querySelectorAll(`input[name="q${ques.id}"]`)
 inputs.forEach((radio)=>{
  radio.addEventListener("change",(e)=>{
    if(answer === e.target.value){
      console.log("yesssssss");
      ans[ques.id]=e.target.value
      console.log(ans);
    }else{
      console.log("nooooooooooo");
      delete ans[ques.id]
      console.log(ans);
      
    }
    
  })
 })
  
}



function funushExam(){
  submit.addEventListener("click",()=>{
  console.log(ans);
 
after()
clearInterval(timmer)


})
  
}

function startTimer() {

 let timmer = setInterval(function(){
     time_Exam--

     let minetus = Math.floor(time_Exam / 60)

     console.log(minetus);

     let seconde = time_Exam % 60
     
     counttime.innerHTML = ` You have => ${minetus} : ${seconde<10? "0":""}${seconde}`
     if(time_Exam<=0){
      clearInterval(timmer)
      alert("sorry the time is fibished")
      after()
      // window.location.href="index.html"
    }
    submit.addEventListener("click",()=>{
       clearInterval(timmer)
      
     })

 },1000)

};



function after(){
  result.style.display="block"
   let total =Object.keys(ans).length 
  result.innerHTML=`
  <p>You name is ${localStorage.getItem("name")}</p>
  <p>You Result is ${total} from ${Question_Data.length} </p>
  `
if(total <= 4){
  result.innerHTML+=`
  <p> opps you fail try agein later</p>
  `
}else if(total <=6){
   result.innerHTML+=`
  <p> yor grad is Good</p>
  `
}else if(total <=9){
   result.innerHTML+=`
  <p> your Grad is very Good</p>
  `
}else{
   result.innerHTML+=`
  <p>Your Grad is excillent</p>
  `
}
}

function Show_Questions_Number(){

  Questions.forEach((item)=>{

    quesNum.innerHTML += `
    <label>
    <input class="radioNum" type="radio" name="question" data-id="${item.id}">
    Q ${item.id}
    </label>
    `

  })

  let numques = document.querySelectorAll(".radioNum")

  numques.forEach((rad)=>{

    rad.addEventListener("change",()=>{

      let id = rad.dataset.id

      count = id - 1

      render()

    })

  })

}

function updateSlide(){
  let radios = document.querySelectorAll(".radioNum")

  radios.forEach((radio)=>{
    if(Number(radio.dataset.id) === count + 1){
      radio.checked = true
    }
  })
}