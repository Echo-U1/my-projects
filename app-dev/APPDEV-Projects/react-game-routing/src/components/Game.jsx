import {useLocation} from "react-router-dom"
export  default function Game(){
    const location= useLocation()
    const game = location.state.game;
    return(
        
        <div>
            <h1>{game.name}</h1>
            <p>{game.description}</p>
            <hr></hr>
            <h2>Reviews:</h2>
            <ul>
                <li className="comments">{game.review1}</li>
                <li className="comments">{game.review2}</li>
                <li className="comments">{game.review3}</li>
            </ul>
        </div>
        
    )
}