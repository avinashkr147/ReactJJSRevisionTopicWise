
import { useEffect, useState } from 'react'
import './App.css'
import Login from './components/Login'
import Profile from './components/Profile'
import UserContext from './context/UserContext'
import { Card } from './components/CardComponent/Card.jsx';

function App() {
    const [data,setData] =useState(null);
    

    
    
    
useEffect( () =>{
 Postdata().then( (data) =>{
    setData(data)
 })
  
},[ ])
  return (
    // <UserContextProvider>
    //   <h1>React with Chai and share is important</h1>
    //   <Login />
    //   <Profile />

    // </UserContextProvider>
  //   <div>
  //  <h1>Data From API</h1>
  //  {
  //   data ? data.map( (e) =>{
          
  //     return   <li>
  //         <i style={
  //           {
  //             backgroundColor:'pink',margin:"10px"
  //           }
  //         }>{e.body}</i>
  //       </li>
  //   }) : <p>Data not found</p>
  //  }

  //   </div>
 // )
     <Card /> 
  )
}