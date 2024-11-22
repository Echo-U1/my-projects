import { Link } from "react-router-dom"
const games = [
    {id:1,
     name: 'TeamFight Tactics',
     description:'chess',
    },
    {id:2,
        name: 'Valorant',
        description:'most popular FPS game',
       },
    {id:3,
        name: '2XKO',
        description:'2v2 tag Team Figthing Game',
    }
]
export default function Games(){
    return(
        <>
            <h1>GAMES LIST:</h1>
                <ul>
                    {games.map((game)=>(
                        <li key = {game.id}>
                            <Link to = {'/games/${game.id}'} state={{game}}>{game.name.toUpperCase()}</Link> <br />
                            {game.description}
                        </li>
                    ))}
                </ul>
        </>
    )
}