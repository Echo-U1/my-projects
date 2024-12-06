import {useLocation} from "react-router-dom"
export default function Product(){
    const location= useLocation()
    const product = location.state.product;
    return(
        <>
        <div>
            <h1 className="productName">{product.name}</h1>
            <p className="description">{product.description}</p>
            <p className="description">{product.description2}</p>
            
            <div>
        <div className="product-section">
            <h2>Materials</h2>
            <p><strong>Case:</strong> {product.materials.case}</p>
            <p><strong>Plate:</strong> {product.materials.plate}</p>
            <p><strong>PCB:</strong> {product.materials.pcb}</p>
        </div>
        <div className="product-section">
            <h2>Key Switches</h2>
            <p><strong>Type:</strong> {product.keySwitches.type}</p>
            <p><strong>Brand:</strong> {product.keySwitches.brand}</p>
            <p><strong>Actuation Force:</strong> {product.keySwitches.actuationForce}</p>
            <p><strong>Travel Distance:</strong> {product.keySwitches.travelDistance}</p>
        </div>
        <div className="product-section">
            <h2>Key Caps</h2>
            <p><strong>Material:</strong> {product.keyCaps.material}</p>
            <p><strong>Profile:</strong> {product.keyCaps.profile}</p>
            <p><strong>Design:</strong> {product.keyCaps.design}</p>
        </div>
        <div className="product-section">
            <h2>Connection Type</h2>
            <p><strong>Primary:</strong> {product.connectionType.primary}</p>
            <p><strong>Secondary:</strong> {product.connectionType.secondary}</p>
            <p><strong>Battery:</strong> {product.connectionType.battery}</p>
        </div>
        <div className="product-section">
            <h2>Additional Features</h2>
            <p><strong>RGB Lighting:</strong> {product.additionalFeatures.rgbLighting}</p>
            <p><strong>Software:</strong> {product.additionalFeatures.software}</p>
            <p><strong>Extras:</strong> {product.additionalFeatures.extra}</p>
        </div>
        
    </div>
            <hr></hr>

        </div>
        <h1 className="manual">MANUAL</h1> <br/>
        

       
        </>
        
            
    )
}