export default function Footer(){
    //stateless component  = no hooks, no functions, no states - render text
    //funtion componet = have functions, have events, have states
    return(
<footer>
    <hr />
    <p>&copy; {new Date().getFullYear()} My Favorite Games  || Written by: Yuwan Cayso</p>
</footer>

    )
}

