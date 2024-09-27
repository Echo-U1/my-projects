import PropTypes from 'prop-types'
export default function Body(props) {
    const quotes = [
        "\"A good decision is based on knowledge and not on numbers.\"",
        "\"Be kind, for everyone you meet is fighting a harder battle.\"",
        "\"Only the dead have seen the end of war.\"",
        "\"Never discourage anyone...who continually makes progress, no matter how slow.\"",
        "\"I am the wisest man alive, for I know one thing, and that is that I know nothing.\""
        ]

        //ordered
        const btn = document.getElementById("btn")
        const quote = document.querySelector(".quote")

        let x = 0
    btn.addEventListener("click", () =>{
    
    const orderNumber = x++
    if(x == 5){
        x = 0
    }
    quote.textContent = quotes[orderNumber]
})


    //random
    const btn2 = document.getElementById("btn2")
    btn2.addEventListener("click", () =>{
    
        const randomNumber = Math.floor(Math.random()* quotes.length)
        quote.textContent = quotes[randomNumber]
    })
    


    return(
        <body>
              <main>
            <div class="container">
                <h2>Quote: 
                    <span class="quote">
                        Click to gain wisdom!
                    </span>
                </h2>
                <button class="btn btn-hero" id="btn">Ordered</button>
                <button class="btn btn-hero" id="btn2">Random</button>
            </div>
        </main>
        
        </body>
    )


}