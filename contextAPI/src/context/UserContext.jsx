import React, { createContext } from 'react'

export const dataContext = createContext()

const userData  = {
  name : 'Avii',
  age:2222,
  city : 'Hajipur'
}
const UserContext = ({children}) => {
 // console.log(children);
  
  return (
    <dataContext.Provider value={userData}>
    {children}
    </dataContext.Provider>
  )
}

export default UserContext