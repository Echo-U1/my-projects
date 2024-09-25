import PropTypes from 'prop-types'
export default function Body(props) {
    return(
        <div className="container">
        <img src="https://images-na.ssl-images-amazon.com/images/I/71kqc5r2ZTL._AC_SL1500_.jpg" />
        <p>Model:<strong>{props.model}'s</strong></p>
        
        <h1>Product Overview:</h1>
        <p>The KB-X1000 is a high-performance mechanical keyboard designed for gamers, 
    professionals, and everyday users who demand precision and comfort. It features customizable RGB 
    backlighting, durable mechanical switches, and programmable keys to enhance your typing and gaming 
    experience.</p>

    <h1>Specifications</h1>
        <h2>Switch Type: {props.type}</h2>
        <h2>Key Layout: {props.layout}</h2>
        <h2>Backlighting: {props.light}</h2>
        <h2>Connectivity: {props.connect}</h2>
        <h2>Dimensions: {props.dimen}</h2>
        <h2>Weight: {props.weight}</h2>
        <h2>Cable Length: {props.length}</h2>
        <h2>Additional Features: {props.features}</h2>


        <h1>In the Box:</h1>
        <h2>{props.it1}</h2>
        <h2>{props.it2}</h2>
        <h2>{props.it3}</h2>
        <h2>{props.it4}</h2>
        <h2>{props.it5}</h2>


        <h1>Key Features:</h1>
        <h2>Customizable RGB Backlighting: {props.rt1}</h2>
        <h2>Mechanical Switches: {props.rt2}</h2>
        <h2>Programmable Keys: {props.rt3}</h2>
        <h2>Anti-Ghosting & N-Key Rollover: {props.rt4}</h2>
        <h2>Dedicated Media Controls: {props.rt5}</h2>


        <h1>Setup Instructions</h1>
        <h2>Unboxing:</h2>
        <h3>{props.k1}</h3>
        <h2>Connecting the Keyboard:</h2>
        <h3>{props.k2}</h3>
        <h3>{props.k3}</h3>
        <h2>Software Installation (Optional):</h2>
        <h3>{props.k4}</h3>
        <h3>{props.k5}</h3>
        <h2>Keycap Removal and Replacement:</h2>
        <h3>{props.k6}</h3>
        <h3>{props.k7}</h3>
       

        <h1>Using the Keyboard</h1>

        <h1>Troubleshooting</h1>

        <h1>Maintenance and Care</h1>
        
        <h1>Warranty and Support</h1>




        <p></p>
        
        </div>
    )
}
Body.PropTypes = {
    model: PropTypes.string,

    type: PropTypes.string,
    layout: PropTypes.string,
    light: PropTypes.string,
    connect: PropTypes.string,
    dimen: PropTypes.string,
    weight: PropTypes.string,
    length: PropTypes.string,
    features: PropTypes.string,

    //in box
    it1: PropTypes.string,
    it2: PropTypes.string,
    it3: PropTypes.string,
    it4: PropTypes.string,
    it5: PropTypes.string,
    
    //Key Features
    rt1: PropTypes.string,
    rt2: PropTypes.string,
    rt3: PropTypes.string,
    rt4: PropTypes.string,
    rt5: PropTypes.string,

    //Setup
    k1: PropTypes.string,

    k2: PropTypes.string,
    k3: PropTypes.string,

    k4: PropTypes.string,
    k5: PropTypes.string,

    k6: PropTypes.string,
    k7: PropTypes.string,
}
