import React, {useState} from 'react';
export default function Counter(){
const [count, setCount] = useState(0)

//to increment
const incrementCount = () => {

    //previous state  => new state
    setCount(c => c + 1)
}

const decrementCount = () =>{
    setCount(c => c -1)
}

const resetCount= () =>{
    setCount(c => c =0)
}

return(
    <div className="container">
        <p className="counter-container">
            Counter: <br />{count}
        </p>
        &nbsp;
            <button className="button-container-increment" onClick={decrementCount}>Decrement</button>
            <button className="button-container-increment" onClick={resetCount}>Reset</button>
            <button className="button-container-increment" onClick={incrementCount}>Increment</button>


    </div>
)


}