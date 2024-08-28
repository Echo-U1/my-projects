//set initial value for count
let count = 0;

//select value and buttons
const btns = document.querySelectorAll('.btn')
const value =document.querySelector('#value')


btns.forEach((btn) => {
    btn.addEventListener('click', (e) => {

        console.log(e.currentTarget.classList)
        const styles = e.currentTarget.classList

        if(styles.contains ('decrease')){
            count--

        }else if (styles.contains('increase')){
            count++

        }
        
        else if (styles.contains('plus5')){
            count = count + 5

        }else if (styles.contains('min5')){
            count -= 5

        }else if (styles.contains('random')){
           count = getRandomNumber();
            }
        
        else{
            count = 0
        }

       
        value.textContent = count

        

      




        if (count > 0){
            value.style.color = "green"
        }

        if(count < 0 ){
            value.style.color = "red"
        }

        if(count == 0 ){
            value.style.color = "black"
        }
    })
})



const getRandomNumber = () => {
    const randN = Math.floor(Math.random() * 100);
    return count >= 0.5? -randN : randN
}