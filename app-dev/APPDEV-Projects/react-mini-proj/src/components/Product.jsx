import {useLocation} from "react-router-dom"
export default function Product(){
    const location= useLocation()
    const product = location.state.product;
    return(
        <div>
            <h1>{product.name}</h1>
            <img className="background" src={product.background} alt={product.name}  />
            <p className="description">{product.description}</p>
            <p className="description">{product.description2}</p>
            <h2>MANUAL</h2> <br/>
            <hr></hr>
        </div>
    )
}