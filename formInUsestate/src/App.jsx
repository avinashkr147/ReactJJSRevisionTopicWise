import {use, useState} from 'react'
import './App.css'

function App() {
 const [to,setTo] = useState('ishuu');
 const [message,setMessage] = useState('heyyy');

const handleSubmit = (e)=>{
  e.preventDefault();
  setTimeout(() => {
    alert(` ${message} 💝 ${to} ki`)

  }, 2000);
}
 
  return (
 <>
   <div style={{
    backgroundColor:'Highlight',
    height:'300px',
    width:'200px'
   }}>
    <form    onSubmit={handleSubmit}>
    <label>
      To:{" "}
      <select 
      value={to}
      onChange={(e) =>setTo(e.target.value)}
      >
      <option value="ishuu">ishuu</option>
      <option value="avi">avi</option>
      <option value="avinash">avinash</option>
     </select>
    </label>
    <div>
    <textarea
    style={{
      margin:'20px',
      width:'170px',
      height:'100px'
    }}
    placeholder='Message....'
    value={message}
    onChange={
      (e) =>{ setMessage(e.target.value)  }
    }
    ></textarea>
    </div>
    
    <button type='submit'
 
    >send</button>
    </form>
     




   </div>
 
 </>

  )
}

export default App
