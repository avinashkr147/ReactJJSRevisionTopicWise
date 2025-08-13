import React from 'react'
import { useState } from 'react'


const Form = () => {
    const [userName, setUserName] = useState('')

    const submit =(e)=>{
      e.preventDefault()
      console.log(userName);
      
      setUserName('')
    }

    return (
        <div className=' mt-5  z-10 absolute  w-3xs  h-36  ml-10'>

            <form onSubmit={
                (e)=>{
                    submit(e)
                }
            }>
                <input
                value={userName}
                onChange={ (e)=>{
                    setUserName(e.target.value)
                    
                }
                }
                    className='p-2 bg-auto'
                    type="text" placeholder='Enter Name..' />
                <button
                    className='bg-emerald-500 ml-4 mt-5 rounded p-2'
                >Submit</button>
            </form>
        </div>                          //Form Handling 
    )
}

export default Form