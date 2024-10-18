import Footer from  './Footer';
import Body from './Body';
import Header from './Header';



export default function App(){
    return(
        <>
        <Header />
        <br />
        <Body />
        <br />
        <Body name = "Rens" food = "Potato" isHealthy = {true} age = {20}/>    
        <br />
        <Body name = "El" food = "Strawberry Shortcake" isHealthy = {false} age = {19}/>
        <br />        
        <Body name = "U1" food = "Burger" isHealthy = {false} age = {19}/>
        <br />        
        <Body name = "Chica" food = "Pizza" isHealthy = {false} age = {11}/>
        <br />        
        <Body name = "Jamal" food = "Hotdog" isHealthy = {false} age = {25}/>
        <br />      

        <Footer />
        </>
        
    )
}