const hex = [0,1,2,3,4,5,6,7,8,9,"A","B","C","D","E","F"]
//#f15025 #AA0123 # ADF000 sample outputs

//comtrols
const btn = document.getElementById("btn")

//controls the content of span class = color
const color = document.querySelector(".color")

btn.addEventListener("click", () =>{
    let hexColor = '#'
    for(let i = 0; i<6; i++){
       hexColor += hex[getRandonNumber()]
    }

    color.textContent = hexColor
    document.body.style.backgroundColor = hexColor
})

getRandonNumber = () => {
    return Math.floor(Math.random()* hex.length)
}