import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import Header from './Header'
import Footer from './Footer'
import ListOfFruits from './ListOfFruits'

function App() {
  //array of fruits => 
  const fruits = [
    {id: 1, name: "apple", color: "red"},//apple obj
    {id: 2, name: "banana", color: "yellow"},//banana obj
    {id: 3, name: "orange", color: "orange"}, //orange obj
    {id: 4, name: "grape", color: "purple"},//grape obj
    {id: 5, name: "kiwi", color: "green"}//kiwi obj
  ]

  const desserts = [
    {id: 1, name: "cake" ,color: "red"},
    {id: 2, name: "ice cream", color: "blue"},
    {id: 3, name: "pie" ,color: "green"}

  ]


  return (
    <>
    <Header />
    {/* {fruits.length > 0 && <ListOfFruits  items = {fruits} category = "My Favorite Fruits"/> */}
    {fruits.length > 0 ? (<ListOfFruits  items = {fruits} category = "My Favorite Fruits"/>) : (<p>No Fruits  </p>)}
    {desserts.length > 0 ? (<ListOfFruits items = {desserts}  category = "My Favorite Desserts"/>) : (<p>I dont like Desserts</p>)}
    <Footer/>
    </>
  )
}

export default App
