import { Link } from "react-router-dom"

const products = [
    {id:1,
     name: 'PikaBoard',
     image:'https://thecoopidea.com/cdn/shop/products/PP-02_20623e0f-406c-4d6e-afea-95da40cc945e.png?v=1666208987&width=800',
     background:'https://cdn.shopify.com/s/files/1/0253/3294/0882/t/3/assets/mobile_-1-1666212895262.png?v=1666212897',
     description:'At Imagine Worlds, we bring your favorite Pokémon to life with our exclusive Pikachu Artisan Keyboard. This limited-edition keyboard is designed for Pokémon fans and keyboard enthusiasts alike, blending playful design with premium craftsmanship.',
     price:'$100.00',
     materials: {
        case: "ABS Plastic with a Pikachu-themed graphic",
        plate: "Aluminum",
        pcb: "High-quality multi-layer PCB"
    },
    keySwitches: {
        type: "Membrane",
        brand: "Pikachu-themed Membrane Switches",
        actuationForce: "55g",
        travelDistance: "3mm"
    },
    keyCaps: {
        material: "Double-shot PBT",
        profile: "OEM Profile",
        design: "Pikachu-themed legends with yellow and black color scheme"
    },
    connectionType: {
        primary: "USB Type-C (detachable cable)",
        secondary: "Bluetooth 5.0",
        battery: "3000mAh rechargeable lithium-ion"
    },
    additionalFeatures: {
        rgbLighting: "None",
        software: "Compatible with Pikachu Keyboard Manager Software for macros and lighting effects",
        extra: "Comes with a Pikachu figurine keycap puller"
    }
    },
    {id:2,
        name: 'Eveeboard',
        image:'https://thecoopidea.com/cdn/shop/products/PP-06_344c45dc-d218-4b40-81be-7db32edf2f96.png?v=1666209315&width=800',
        background:'https://cdn.shopify.com/s/files/1/0253/3294/0882/t/3/assets/banner02-1666209894204.png?v=1666209900',
        description: 'Introducing our Eevee Artisan Keyboard from Imagine Worlds! This charming keyboard features custom keycaps showcasing Eevee\'s evolutions in vibrant, fade-resistant colors. With dynamic RGB backlighting, customizable mechanical switches, and a unique hand-painted Eevee spacebar, it offers both style and performance. Enjoy wireless connectivity and a delightful typing experience with this versatile and whimsical addition to your setup. Perfect for any Pokémon fan!',
        price:'$100.00',
        materials: {
            case: "ABS Plastic with an Eevee-themed graphic",
            plate: "Aluminum",
            pcb: "High-quality multi-layer PCB"
        },
        keySwitches: {
            type: "Membrane",
            brand: "Eevee-themed Membrane Switches",
            actuationForce: "50g",
            travelDistance: "3mm"
        },
        keyCaps: {
            material: "Double-shot PBT",
            profile: "OEM Profile",
            design: "Eevee-themed legends with brown and cream color scheme"
        },
        connectionType: {
            primary: "USB Type-C (detachable cable)",
            secondary: "Bluetooth 5.0",
            battery: "3000mAh rechargeable lithium-ion"
        },
        additionalFeatures: {
            rgbLighting: "Fully customizable RGB backlighting",
            software: "Compatible with Eevee Keyboard Manager Software for macros and lighting effects",
            extra: "Comes with an Eevee figurine keycap puller"
        }
       },
    {id:3,
        name: 'Snorboard',
        image:'https://thecoopidea.com/cdn/shop/products/PP-10.png?v=1666209259&width=800',
        background:'https://cdn.shopify.com/s/files/1/0253/3294/0882/t/3/assets/banner03-1666209894232.png?v=1666209904',
        description: 'Introducing the Snorlax Artisan Keyboard from Imagine Worlds! This cozy keyboard features custom keycaps with Snorlax\'s iconic design, soothing RGB backlighting, and a unique hand-painted Snorlax spacebar. Enjoy wireless connectivity and a delightful typing experience with this perfect addition for any Pokémon fan.',
        price:'$100.00',
        materials: {
            case: "ABS Plastic with a Snorlax-themed graphic",
            plate: "Aluminum",
            pcb: "High-quality multi-layer PCB"
        },
        keySwitches: {
            type: "Membrane",
            brand: "Snorlax-themed Membrane Switches",
            actuationForce: "60g",
            travelDistance: "3mm"
        },
        keyCaps: {
            material: "Double-shot PBT",
            profile: "OEM Profile",
            design: "Snorlax-themed legends with blue and cream color scheme"
        },
        connectionType: {
            primary: "USB Type-C (detachable cable)",
            secondary: "Bluetooth 5.0",
            battery: "3000mAh rechargeable lithium-ion"
        },
        additionalFeatures: {
            rgbLighting: "None",
            software: "Compatible with Snorlax Keyboard Manager Software for macros and lighting effects",
            extra: "Comes with a Snorlax figurine keycap puller"
        }
        
       },

]




export default function Products(){
    return(
        <>
            <h1 className="h1Texts">PRODUCTS</h1>
            <ul>
                {products.map((product)=>(
                    <li className="products" key = {product.id}>
                        <div className="productsDiv"
                        style={{ 
                            display: 'flex', 
                            alignItems: 'center', 
                            background: `linear-gradient(to left, rgba(0, 0, 0, 0.3), rgba(0, 0, 0, 1)), url(${product.background})`, 
                            backgroundSize: 'cover', 
                            backgroundPosition: 'center', 
                            borderRadius: '50px', 
                            height:'600px',
                            margin:'10px',
                        }}
                            >
                            
                        <Link className="prodName" to = {'/products/${product.id}'} state={{product}}>
                            <img className="picture" src={product.image} alt={product.name}  />
                        </Link>
                         <p className="description">
                         <Link className="prodName" to = {'/products/${product.id}'} state={{product}}>
                            <h1 className="title">{product.name.toUpperCase()}</h1>
                         </Link>
                             {product.description} 
                             <br /> 
                             <br /> 
                            <h2>{product.price}</h2>
                            
                        </p>
                         <br></br>
                         
                        </div>
                        <hr/>
                       
                    </li>
                ))}
            </ul>
        </>
    )
}