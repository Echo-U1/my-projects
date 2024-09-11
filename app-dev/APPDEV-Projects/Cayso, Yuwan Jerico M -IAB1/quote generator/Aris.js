const quotes = 
["\"Knowing yourself is the beginning of all wisdom.\"",
"\"What is a friend? A single soul dwelling in two bodies.\"",
"\"Educating the mind without educating the heart is no education at all.\"",
"\"Hope is a waking dream.\"",
"\"No great mind has ever existed without a touch of madness.\""]
const btn = document.getElementById("btn")
const quote = document.querySelector(".quote")


btn.addEventListener("click", () => {
    console.log(document.body)
    const randomNumber = getRandonNumber()
    quote.textContent = quotes[randomNumber]
})
getRandonNumber = () => {
    return Math.floor(Math.random()* quotes.length)
}