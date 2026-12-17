

//This is the component for the 1st item
 const btn1 = document.getElementById("btn1")

 //for displaying the information
 btn1.addEventListener("click", () => {

    //create and initialize our variables
    let name = document.getElementById("name").value
    let address = document.getElementById("address").value
    let telephone = document.getElementById("telephone").value
    let major = document.getElementById("major").value

    let x = `Hello! ${name} , I see that your are from ${address} 
    and you are also pursuing ${major} and you can be contacted using ${telephone}.`
    document.getElementById("output1").innerHTML=x
    
 })



 //This is the component for the 2nd item
 const btn2 = document.getElementById("btn2")

 //for displaying the information
 btn2.addEventListener("click", () => {

    //create and initialize our variables
    let amount = document.getElementById("amount").value
    let convert = parseInt(amount)
    let y = convert * 0.23;
    let x = `Your profit is ${y}.`

    document.getElementById("output2").innerHTML=x
    
 })


 //This is the component for the 3rd item
 //for displaying the information


    //create and initialize our variables
    let sixty = `Miles per our is 60`
    let five = 60 * 5;
    let eight = 60 * 8;
    let twelve =  60 * 12;
    let x = `The distance the car will travel in 5 hours is ${five}km
             , The distance the car will travel in 8 hours is ${eight}km
             , The distance the car will travel in 12 hours is ${twelve}km `
    document.getElementById("output3rd").innerHTML=sixty
    document.getElementById("output3").innerHTML=x
    
 

  //This is the component for the 4th item
  const btn4 = document.getElementById("btn4")

  //for displaying the information
  btn4.addEventListener("click", () => {
 
     //create and initialize our variables
     let miles = document.getElementById("miles").value
     let gallons = document.getElementById("gallons").value
     let convert = parseInt(miles,gallons)
     let MPG = miles / gallons;
     let rounded = Math.round(MPG * 100) / 100;
     
     let x = `Your MPG is ${rounded}`
 
     document.getElementById("output4").innerHTML=x
     
  })


   //This is the component for the 5th item
   const btn5 = document.getElementById("btn5")

   //for displaying the information
   btn5.addEventListener("click", () => {
  
      //create and initialize our variables
      let celsius = document.getElementById("celsius").value
      let convert = parseInt(celsius)
      let farenheit = 9 / 5 * convert + 3 ;
      let x = `${celsius} Celsius is ${farenheit}farenheit `
  
      document.getElementById("output5").innerHTML=x
      
   })

   //This is the component for the 6th item
   const btn6 = document.getElementById("btn6")

   //for displaying the information
   btn6.addEventListener("click", () => {
  
      //create and initialize our variables
      let cookies = document.getElementById("cookies").value
      let convert = parseInt(cookies)
      let calories = cookies * 75;
      let x = `You have gained ${calories} calories `
  
      document.getElementById("output6").innerHTML=x
      
   })


   //This is the component for the 6th item
   const btn7 = document.getElementById("btn7")

   //for displaying the information
   btn7.addEventListener("click", () => {
  
      //create and initialize our variables
      let mal = document.getElementById("males").value
      let fem = document.getElementById("females").value
      let m = parseInt(mal)
      let f = parseInt(fem)

      m/= 20;
      f/= 20;

      let x = `There are ${m * 100}% males, and ${f * 100}% females `
  
      document.getElementById("output7").innerHTML=x
      
   })