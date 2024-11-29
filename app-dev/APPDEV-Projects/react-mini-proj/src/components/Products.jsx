import { Link } from "react-router-dom"

const products = [
    {id:1,
     name: 'Pika Board',
     image:'https://thecoopidea.com/cdn/shop/products/PP__1.png?v=1666208990',
     background:'',
     description:'At Imagine Worlds, we bring your favorite Pokémon to life with our exclusive Pikachu Artisan Keyboard. This limited-edition keyboard is designed for Pokémon fans and keyboard enthusiasts alike, blending playful design with premium craftsmanship.',
     description2: "The Pikachu Artisan Keyboard from Imagine Worlds features meticulously crafted custom keycaps made of high-quality ABS plastic. These keycaps, showcasing vibrant yellow and iconic Pikachu facial expressions, are durable, fade-resistant, and designed to withstand heavy use. The keyboard is equipped with RGB backlighting that offers a delightful electric glow, perfectly complementing the Pikachu theme. Users can choose from a variety of lighting effects to match their mood or gaming setup. You can select from different mechanical switches to ensure an exceptional typing experience—whether you prefer the clicky responsiveness of blue switches, the smoothness of red switches, or the balance of brown switches. The highlight of this keyboard is the artisan spacebar, featuring a hand-painted Pikachu in action, adding a unique touch. Additionally, the keyboard offers wireless connectivity with Bluetooth support, providing a clutter-free setup and compatibility with multiple devices.",
     author: '',
     publisher:'',
     review1:'',
     review2:'',
     review3:''
    }

]


export default function Products(){
    return(
        <>
            <h1>PRODUCTS</h1>
            <ul>
                {products.map((product)=>(
                    <li className="products" key = {product.id}>
                        <Link to = {'/products/${product.id}'} state={{product}}>
                            <h1 className="title">{product.name.toUpperCase()}</h1> <br/>
                            <img className="picture" src={product.image} alt={product.name}  />
                        </Link> <br />
                         <p className="description">{product.description}</p>
                         <hr/>
                    </li>
                ))}
            </ul>
        </>
    )
}