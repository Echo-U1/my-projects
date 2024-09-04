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
        <Body name = "Rens" food = "sda" isHealthy = {false} age = {20}/>        
        <Body name = "El" food = "s" isHealthy = {false} age = {20}/>        
        <Body name = "U1" food = "d" isHealthy = {false} age = {20}/>        
        <Body name = "Chica" food = "s" isHealthy = {false} age = {20}/>        
        <Body name = "Jamal" food = "s" isHealthy = {false} age = {20}/>      

        <Footer />
        </>
        
    )
}