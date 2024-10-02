import React, {useState} from 'react'
export default function Body() {
    
    const quotes = [
        "\"A good decision is based on knowledge and not on numbers.\"",
        "\"Be kind, for everyone you meet is fighting a harder battle.\"",
        "\"Only the dead have seen the end of war.\"",
        "\"Never discourage anyone...who continually makes progress, no matter how slow.\"",
        "\"I am the wisest man alive, for I know one thing, and that is that I know nothing.\""
        ]

        const [quote, setQuote] = useState(quotes[0]);
        const [index,setIndex] = useState(0)

        //random
        function getRandomNumber(){
           return Math.floor(Math.random() * quotes.length)
        }

        function randomQuotes(){

            return quotes[getRandomNumber()]
        }
        function randomQuotesChange() {
            setQuote(randomQuotes())
        }


        //ordered
  
        let x = 0
        function orderedQuotes(){
            const nextIndex = (index + 1) % quotes.length
            setQuote(quotes[nextIndex])
            setIndex(nextIndex)
         }

    
  


   


    return(
        <body>
              <main>
            <div class="container">
                <h2>Quote: 
                    <span class="quote">
                        {quote}
                    </span>
                </h2>
                <button class="btn btn-hero" id="btn"  onClick={orderedQuotes}>Ordered</button>
                <button class="btn btn-hero" id="btn" onClick={randomQuotesChange}>Random</button>
            </div>
        </main>
        
        </body>
    )


}