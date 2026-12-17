import { Link } from "react-router-dom";

const products = [
    {
        id: 1,
        name: 'PikaBoard',
        image: 'https://thecoopidea.com/cdn/shop/products/PP-02_20623e0f-406c-4d6e-afea-95da40cc945e.png?v=1666208987&width=800',
        background: 'https://cdn.shopify.com/s/files/1/0253/3294/0882/t/3/assets/mobile_-1-1666212895262.png?v=1666212897',
        description: 'At Imagine Worlds, we bring your favorite Pokémon to life with our exclusive Pikachu Artisan Keyboard. This limited-edition keyboard is designed for Pokémon fans and keyboard enthusiasts alike, blending playful design with premium craftsmanship.',
        price: '$100.00',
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
    {
        id: 2,
        name: 'Eveeboard',
        image: 'https://thecoopidea.com/cdn/shop/products/PP-06_344c45dc-d218-4b40-81be-7db32edf2f96.png?v=1666209315&width=800',
        background: 'https://cdn.shopify.com/s/files/1/0253/3294/0882/t/3/assets/banner02-1666209894204.png?v=1666209900',
        description: 'Introducing our Eevee Artisan Keyboard from Imagine Worlds! This charming keyboard features custom keycaps showcasing Eevee\'s evolutions in vibrant, fade-resistant colors. With dynamic RGB backlighting, customizable mechanical switches, and a unique hand-painted Eevee spacebar, it offers both style and performance.',
        price: '$100.00',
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
    {
        id: 3,
        name: 'Snorboard',
        image: 'https://thecoopidea.com/cdn/shop/products/PP-10.png?v=1666209259&width=800',
        background: 'https://cdn.shopify.com/s/files/1/0253/3294/0882/t/3/assets/banner03-1666209894232.png?v=1666209904',
        description: 'Introducing the Snorlax Artisan Keyboard from Imagine Worlds! This cozy keyboard features custom keycaps with Snorlax\'s iconic design, soothing RGB backlighting, and a unique hand-painted Snorlax spacebar. Enjoy wireless connectivity and a delightful typing experience with this perfect addition for any Pokémon fan.',
        price: '$100.00',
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
        {
            id: 4,
            name: 'Zeno-board',
            image: 'https://www.pngmart.com/files/16/Light-Gaming-Keyboard-Transparent-Background.png',
            background: 'https://wallpaperaccess.com/full/2602747.jpg',
            description: 'Harness the power of the Omni-King with the Zeno-board. This keyboard embodies supreme energy, perfect for gamers and creators looking for unparalleled control.',
            price: '$120.00',
            materials: {
                case: "ABS Plastic with a cosmic-themed design",
                plate: "Aluminum",
                pcb: "High-performance multi-layer PCB"
            },
            keySwitches: {
                type: "Mechanical",
                brand: "Supreme Linear Switches",
                actuationForce: "65g",
                travelDistance: "4mm"
            },
            keyCaps: {
                material: "Double-shot PBT",
                profile: "OEM Profile",
                design: "Cosmic symbols with blue and gold color scheme"
            },
            connectionType: {
                primary: "USB Type-C (detachable cable)",
                secondary: "Bluetooth 5.0",
                battery: "4000mAh rechargeable lithium-ion"
            },
            additionalFeatures: {
                rgbLighting: "Galaxy-inspired RGB backlighting",
                software: "ZenoBoard Config Manager for macros and lighting effects",
                extra: "Comes with an exclusive Omni-King keycap"
            }
        },
        {
            id: 5,
            name: 'YX-RGB Keyboard',
            image: 'https://i5.walmartimages.com/asr/038cdd33-01c0-41f0-a1d1-9c63de622744_5.408267355efd544b5065827938323963.png',
            background: 'https://wallpapers.com/images/hd/vertical-lines-spectrum-rgb-dhejp83aw9w24edc.jpg',
            description: 'Unleash vibrant performance with the YX-RGB Keyboard. A perfect fit for professionals and gamers who appreciate dazzling design and reliability.',
            price: '$115.00',
            materials: {
                case: "ABS Plastic with a sleek RGB-focused design",
                plate: "Aluminum",
                pcb: "High-performance multi-layer PCB"
            },
            keySwitches: {
                type: "Mechanical",
                brand: "Smooth Linear Switches",
                actuationForce: "60g",
                travelDistance: "3.5mm"
            },
            keyCaps: {
                material: "Double-shot PBT",
                profile: "OEM Profile",
                design: "Rainbow RGB legends with black base"
            },
            connectionType: {
                primary: "USB Type-C (detachable cable)",
                secondary: "Bluetooth 5.0",
                battery: "3500mAh rechargeable lithium-ion"
            },
            additionalFeatures: {
                rgbLighting: "Fully customizable RGB backlighting",
                software: "YX-RGB Manager for advanced settings",
                extra: "Comes with a bonus RGB cleaning brush"
            }
        },
        {
            id: 6,
            name: 'Spongeboard',
            image: 'http://eu.ghostkeyboards.com/cdn/shop/products/New-2-2_8bc4196b-ff27-4dfd-86cb-6d518002e2ef_1200x1200.png?v=1646679209',
            background: 'https://manybackgrounds.com/images/hd/cool-spongebob-squarepants-yellow-digital-art-8jdf97xi8i6fbxjh.jpg',
            description: 'Soak up the fun with the Spongeboard! Bright, cheerful, and durable, this keyboard is perfect for those who bring creativity to life.',
            price: '$110.00',
            materials: {
                case: "ABS Plastic with a sponge-themed design",
                plate: "Aluminum",
                pcb: "High-performance multi-layer PCB"
            },
            keySwitches: {
                type: "Mechanical",
                brand: "Spongey Tactile Switches",
                actuationForce: "55g",
                travelDistance: "3mm"
            },
            keyCaps: {
                material: "Double-shot PBT",
                profile: "OEM Profile",
                design: "Yellow legends with blue accents"
            },
            connectionType: {
                primary: "USB Type-C (detachable cable)",
                secondary: "Bluetooth 5.0",
                battery: "3000mAh rechargeable lithium-ion"
            },
            additionalFeatures: {
                rgbLighting: "Ocean-inspired RGB backlighting",
                software: "Spongeboard Configurator",
                extra: "Includes a jellyfish-shaped keycap"
            }
        },
        {
            id: 7,
            name: 'GengarBoard',
            image: 'https://hexgears.com/cdn/shop/files/Q3Pro-7.png?v=1730788346&width=1500',
            background: 'https://c4.wallpaperflare.com/wallpaper/295/337/318/pokemon-ghosts-gengar-haunter-wallpaper-preview.jpg',
            description: 'Add a spooky vibe with the GengarBoard. Its spectral design and premium performance are perfect for late-night gamers and enthusiasts.',
            price: '$130.00',
            materials: {
                case: "ABS Plastic with a ghostly design",
                plate: "Aluminum",
                pcb: "High-performance multi-layer PCB"
            },
            keySwitches: {
                type: "Mechanical",
                brand: "Ghostly Tactile Switches",
                actuationForce: "70g",
                travelDistance: "3.8mm"
            },
            keyCaps: {
                material: "Double-shot PBT",
                profile: "OEM Profile",
                design: "Purple and black legends with a spooky touch"
            },
            connectionType: {
                primary: "USB Type-C (detachable cable)",
                secondary: "Bluetooth 5.0",
                battery: "3500mAh rechargeable lithium-ion"
            },
            additionalFeatures: {
                rgbLighting: "Spectral RGB effects",
                software: "GengarBoard Manager",
                extra: "Comes with a ghostly keycap puller"
            }
        },
        {
            id: 8,
            name: 'Naruto V1 Keyboard',
            image: 'https://akkogear.de/cdn/shop/products/5075-__RGB_212d70e6-7bab-46a5-aedc-78e51aa0f802.png?v=1678693231',
            background: 'https://akkogear.de/cdn/shop/products/5075-__RGB_-1.png?v=1678693243&width=2000',
            description: 'Channel your inner ninja with the Naruto V1 Keyboard, designed for stealth, speed, and style. A must-have for anime enthusiasts.',
            price: '$150.00',
            materials: {
                case: "ABS Plastic with a Naruto-themed design",
                plate: "Aluminum",
                pcb: "High-performance multi-layer PCB"
            },
            keySwitches: {
                type: "Mechanical",
                brand: "Ninja Linear Switches",
                actuationForce: "50g",
                travelDistance: "3.5mm"
            },
            keyCaps: {
                material: "Double-shot PBT",
                profile: "OEM Profile",
                design: "Orange and black ninja-inspired legends"
            },
            connectionType: {
                primary: "USB Type-C (detachable cable)",
                secondary: "Bluetooth 5.0",
                battery: "4000mAh rechargeable lithium-ion"
            },
            additionalFeatures: {
                rgbLighting: "Chakra-inspired RGB effects",
                software: "Naruto Keyboard Manager",
                extra: "Comes with a kunai-shaped keycap puller"
            }
        },
        {
            id: 9,
            name: 'DragonBall Keyboard',
            image: 'https://static.wixstatic.com/media/71a6c2_643a517a2b584f388a511430d683cde6~mv2.png',
            background: 'https://images-wixmp-ed30a86b8c4ca887773594c2.wixmp.com/f/11e62ffb-3ee1-4d8c-b2b0-fa9fba112532/dfjbsmq-61f0bfbe-20d2-4ee1-9c29-623653633bab.jpg?token=eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJzdWIiOiJ1cm46YXBwOjdlMGQxODg5ODIyNjQzNzNhNWYwZDQxNWVhMGQyNmUwIiwiaXNzIjoidXJuOmFwcDo3ZTBkMTg4OTgyMjY0MzczYTVmMGQ0MTVlYTBkMjZlMCIsIm9iaiI6W1t7InBhdGgiOiJcL2ZcLzExZTYyZmZiLTNlZTEtNGQ4Yy1iMmIwLWZhOWZiYTExMjUzMlwvZGZqYnNtcS02MWYwYmZiZS0yMGQyLTRlZTEtOWMyOS02MjM2NTM2MzNiYWIuanBnIn1dXSwiYXVkIjpbInVybjpzZXJ2aWNlOmZpbGUuZG93bmxvYWQiXX0.VjhV0HrwY_TEGP2j6KLOv1Td2zVZRsXAZJkoxYhgek0',
            description: 'Summon the power of the Dragon Balls with this dynamic keyboard. A must-have for fans of action-packed adventures.',
            price: '$95.00',
            materials: {
                case: "ABS Plastic with a Dragon Ball-themed design",
                plate: "Aluminum",
                pcb: "High-performance multi-layer PCB"
            },
            keySwitches: {
                type: "Mechanical",
                brand: "Super Saiyan Switches",
                actuationForce: "60g",
                travelDistance: "3.2mm"
            },
            keyCaps: {
                material: "Double-shot PBT",
                profile: "OEM Profile",
                design: "Orange and yellow legends with Dragon Ball icons"
            },
            connectionType: {
                primary: "USB Type-C (detachable cable)",
                secondary: "Bluetooth 5.0",
                battery: "3000mAh rechargeable lithium-ion"
            },
            additionalFeatures: {
                rgbLighting: "Aura-inspired RGB effects",
                software: "Dragon Ball Keyboard Manager",
                extra: "Includes a Shenron keycap puller"
            }
        },
        {
            id: 10,
            name: 'Naruto V2 Keyboard',
            image: 'https://ae01.alicdn.com/kf/S36904fcbca264843b7d7e844df45cfabU.png',
            background: 'https://4kwallpapers.com/images/wallpapers/naruto-digital-art-black-background-amoled-2880x1800-5056.png',
            description: 'The Naruto V2 Keyboard takes ninja technology to the next level. With advanced features and bold design, it’s perfect for anime fans.',
            price: '$140.00',
            materials: {
                case: "ABS Plastic with a Naruto-themed design",
                plate: "Aluminum",
                pcb: "High-performance multi-layer PCB"
            },
            keySwitches: {
                type: "Mechanical",
                brand: "Ninja Stealth Switches",
                actuationForce: "55g",
                travelDistance: "3.2mm"
            },
            keyCaps: {
                material: "Double-shot PBT",
                profile: "OEM Profile",
                design: "Orange and black ninja-inspired legends"
            },
            connectionType: {
                primary: "USB Type-C (detachable cable)",
                secondary: "Bluetooth 5.0",
                battery: "4000mAh rechargeable lithium-ion"
            },
            additionalFeatures: {
                rgbLighting: "Chakra-infused RGB effects",
                software: "Naruto V2 Manager",
                extra: "Comes with a kunai-shaped keycap puller"
            }
        }
    ];

    


export default function Products() {
    return (
        <>
            <h1 className="h1Texts">PRODUCTS</h1>
            <ul>
                {products.map((product) => (
                    <li className="products" key={product.id}>
                        <div className="productsDiv"
                            style={{
                                display: 'flex',
                                alignItems: 'center',
                                background: `linear-gradient(to left, rgba(0, 0, 0, 0.3), rgba(0, 0, 0, 1)), url(${product.background})`,
                                backgroundSize: 'cover',
                                backgroundPosition: 'center',
                                borderRadius: '50px',
                                height: '600px',
                                margin: '10px',
                            }}
                        >
                            <Link className="prodName" to={`/products/${product.id}`} state={{ product }}>
                                <img className="picture" src={product.image} alt={product.name} />
                            </Link>
                            <p className="description">
                                <Link className="prodName" to={`/products/${product.id}`} state={{ product }}>
                                    <h1 className="title">{product.name.toUpperCase()}</h1>
                                </Link>
                                {product.description}
                                <br />
                                <br />
                                <h2>{product.price}</h2>
                            </p>
                        </div>
                        <hr />
                    </li>
                ))}
            </ul>
        </>
    );
}
