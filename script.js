
class Start{
    constructor(name,email){
        this.name = name
        this.emial = email
        this.user_Name = document.getElementById("userName")
        this.Emial = document.getElementById("emial") 
        this.next = document.getElementById("next") 
        this.even()
    }
    even(){
        this.next.addEventListener("click",(e)=>{
    e.preventDefault()
    if(this.user_Name.value.trim()==""||this.user_Name.value.trim().length<3){
        alert("you must enter your name o your name is too short")
    }else if(this.Emial.value.trim()==""||this.Emial.value.trim().length<3){
        alert("you must enter your email ")
    }else if(this.Emial.value==="admin@gmail.com"){
        window.location.href="admin.html"
    }else if(this.Emial.value == localStorage.getItem("emial")){
        alert ("you end the exam")
    }else{
        localStorage.setItem("emial",this.Emial.value)
        localStorage.setItem("name",this.user_Name.value)
        window.location.href="task.html"
        
    }

})
    }
}
const user = new Start()