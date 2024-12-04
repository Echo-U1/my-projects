import {useLocation} from "react-router-dom"
export default function Product(){
    const location= useLocation()
    const product = location.state.product;
    return(
        <div>
            <h1 className="productName">{product.name}</h1>
            <p className="description">{product.description}</p>
            <p className="description">{product.description2}</p>
            <h1 className="manual">MANUAL</h1> <br/>
            <hr></hr>
        </div>
    )
}