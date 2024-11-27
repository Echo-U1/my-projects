import { Link } from "react-router-dom"
const games = [
    
    {id:1,
     name: 'Monster Hunter: World',
     image:'https://interfaceingame.com/wp-content/uploads/monster-hunter-world/monster-hunter-world-cover-375x500.jpg',
     background:'https://wallpapercave.com/wp/wp2860340.jpg',
     description:'Monster Hunter: World is an action-role-playing game and the fifth entry of the main Monster Hunter series developed and published by Capcom. The player takes the role of a Hunter traveling to the New World as a part of the Fifth Fleet. The Research Commission asks for volunteers to provide more support in the New World as they study new beasts, particularly the Elder Dragon Zorah Magdaros. Groups of hunters convene in Astera, the New Worlds primary base of operations as they utilize facilities to craft armor and weapons, buy provisions, and undertake quests. Monster Hunter: World features a series first online cross-region multiplayer, uniting the global player base. The game was released for PlayStation 4 and Xbox One on January 26th, 2018, and released on Microsoft Windows on August 9th, 2018. On September 6th, 2019 the Monster Hunter World: Iceborne expansion released.',
     author: 'Larry Correia',
     publisher:'CAPCOM',
     review1:'An absolute masterpiece in the action-RPG genre! The seamless world and intricate monster designs keep me coming back for more. A must-play for any hunting game enthusiast!" - Jane D.',
     review2:'Ive spent hundreds of hours in this game and still find new challenges. The multiplayer aspect truly shines making it a phenomenal experience with friends." - Alex R.',
     review3:'A beautiful game with an incredible amount of content. The expansion Iceborne adds even more depth. Highly recommend!" - Sam T.'
    },
    {id:2,
        name: 'Terraria',
        image:'https://gamefaqs.gamespot.com/a/box/8/2/0/791820_front.jpg',
        background:'https://th.bing.com/th/id/R.88cae6ab079b6c16c849cda46db12959?rik=NVjc8z2zNNZEjA&riu=http%3a%2f%2fgetwallpapers.com%2fwallpaper%2ffull%2fc%2f6%2f0%2f782708-terraria-wallpaper-hd-2139x1262-smartphone.jpg&ehk=F1GkZ1s1DrW1dw2FsCNnTFSw5QZpMrqWSWYfmvFKRCQ%3d&risl=&pid=ImgRaw&r=0',
        description:'Terraria is a 2011 action-adventure sandbox game developed by Re-Logic. Initially released for Windows, the game has since been ported to other PC and console platforms. It includes elements like exploration, crafting, building, painting, and combat with various creatures in a procedurally generated 2D world. Terraria has sold 58.7 million copies as of 2024, making it one of the best-selling video games of all time.',
        author: 'Daniel Roy',
        publisher:'Re-Logic, 505 Games',
        review1:'Terraria offers endless creativity and exploration. Each playthrough feels unique with its procedurally generated worlds. Perfect for both casual and hardcore gamers." - Emily P.',
        review2:'Addictive gameplay with a blend of crafting, building, and combat. I love how every session brings something new to discover." - John K.',
        review3:'"A charming game that stands the test of time. Its pixel art style and deep mechanics keep me entertained for hours." - Laura M.'
       },
    {id:3,
        name: 'Pokemon: Omega Ruby',
        image:'https://m.media-amazon.com/images/M/MV5BODZjMzdkNzQtZDI1OS00NzUzLTk3MTgtOWVkNGE5NzFmMmMzXkEyXkFqcGdeQXVyMTA0MTM5NjI2._V1_.jpg',
        background:'https://metro.co.uk/wp-content/uploads/2014/11/deltaepisode_300dpi.jpg',
        description:'Pokémon Omega Ruby and Pokémon Alpha Sapphire are the second and final paired Generation VI games, serving as enhanced remakes of the third-generation titles Pokémon Ruby and Sapphire. Announced on May 7, 2014, the games were released on November 21, 2014, in most regions, with Europe receiving them on November 28, 2014.',
        author:'Masafumi Nukita',
        publisher: 'Nintendo',
        review1:'"An excellent remake of the original titles with enhanced graphics and new features. Nostalgic yet fresh, perfect for both new players and veterans." - Chris L.',
        review2:'"Loved every moment of it! The added content and improved visuals make it a standout in the Pokémon series. Highly recommended for all fans!" - Mia S.',
        review3:'"The story and gameplay are engaging, and the Mega Evolutions add a fun twist. A great addition to the Pokémon franchise." - Daniel G.',
    },
    {id:4,
        name: 'The Elder Scrolls V: Skyrim',
        image:'https://th.bing.com/th/id/OIP.hnuOYB0O8ARpKOAcfDxy2wAAAA?rs=1&pid=ImgDetMain',
        background:'https://external-preview.redd.it/245wRVUqQoT8-n9sg936OKgiRtKfaku6MMCuLHoBGlQ.jpg?width=1080&crop=smart&auto=webp&s=efd60f6162f76a03e8506189e01102f4ed5d4bc8',
        description:'The Elder Scrolls V: Skyrim is a 2011 action role-playing game developed by Bethesda Game Studios and published by Bethesda Softworks. It is the fifth main installment in The Elder Scrolls series, following The Elder Scrolls IV: Oblivion (2006). The game was released worldwide for Microsoft Windows, PlayStation 3, and Xbox 360 on November 11, 2011.',
        author:'Todd Howard',
        publisher: 'Bethesda Softworks',
        review1:'"Skyrim is a monumental achievement in gaming. The world feels alive, and there’s always something new to discover. Even after years of playing, it never gets old." - Amanda T.',
        review2:'"The freedom and immersion in Skyrim are unmatched. Whether youre slaying dragons or just taking  the scenery, its a truly unforgettable experience. - Mark R.',
        review3:'"A timeless classic that set the standard for open-world RPGs. The detailed lore and endless quests make every playthrough unique and exciting." - Jessica K.'
    },
    {id:5,
        name: 'Skullgirls',
        image:'https://th.bing.com/th/id/OIP.iMwzBwgUOJr-gDDs_qI4AgHaLb?rs=1&pid=ImgDetMain',
        background:'https://images.alphacoders.com/629/629193.jpg',
        description:'Skullgirls is a 2012 fighting video game developed by Reverge Labs and published by Autumn Games. Initially released digitally for PlayStation 3 and Xbox 360, it was later ported to various other home and portable systems. This 2D fighter features team-based combat and centers around the "Skull Heart," an artifact that grants wishes to women. If a woman with an impure soul uses the Skull Heart, she is transformed into a monster known as the "Skullgirl."',
        author:'Alex Ahad',
        publisher: 'Autumn Games, Marvelous',
        review1:'"One of the best indie fighting games out there. The learning curve is rewarding, and the character designs are top-notch." - Sarah J.',
        review2:'"A beautifully animated 2D fighter with deep mechanics. The unique characters and fast-paced action keep me hooked. A gem in the fighting game genre!" - Rachel W.',
        review3:'"Skullgirls has a unique art style and a solid combat system. The storyline is intriguing, and the game is perfect for both solo and multiplayer." - Mike H.',
    }


]
export default function Games(){
    return(
        <>
            <h1>GAMES LIST:</h1>
                <ul>
                    {games.map((game)=>(
                        <li className="games" key = {game.id}>
                            <Link to = {'/games/${game.id}'} state={{game}}>
                            <h1 className="title">{game.name.toUpperCase()}</h1> <br></br>
                            <img className="poster" src={game.image} alt={game.name}  />
                            <img className="background" src={game.background} alt={game.name}  />
                            </Link> <br />
                             <p className="description">{game.description}</p>
                            <hr className="gdivide"/>
                        </li>
                    ))}
                </ul>
        </>
    )
}