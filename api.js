

let Questions = []

try {
    const response =  await fetch("http://localhost:3000/exam")
    if(!response.ok){
        throw new Error("Http Error :" + response.status)
    }
    Questions = await response.json()

    
} catch (error) {
   Questions = []
    
}
export default Questions

//http://localhost:3000/exam