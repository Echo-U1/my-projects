export default function Footer(){
    //stateless component  = no hooks, no functions, no states - render text
    //funtion componet = have functions, have events, have states
    return(
<footer>
    <hr />
    <p>&copy; {new Date().getFullYear()} My Color Picker Website || Written by: Yuwan Cayso</p>
</footer>

    )
}

