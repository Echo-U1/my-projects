const colors = ["green","red","rgba(133,122,200)", "#f15025"]
const btn = document.getElementById("btn")
const color = document.querySelector(".color")

//functions for chnaging the color
btn.addEventListener("click", () => {
    //Targeting the document body
    console.log(document.body)
    //getting random number from getRandomNumber()
    const randomNumber = getRandonNumber()
    //referencing the background color of the document body
    document.body.style.backgroundColor = colors [randomNumber]
    //change the fpnt color for our span tag
    color.textContent = colors[randomNumber]
})
getRandonNumber = () => {
    return Math.floor(Math.random()* colors.length)
}