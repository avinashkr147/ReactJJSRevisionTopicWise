import { useState } from 'react'
import './App.css'
import { Card } from '../../todoApp/src/components/Card'
import { Button } from '../../todoApp/src/components/Button'
import { Input } from '../../todoApp/src/components/Input'

function App() {


  return (
    <>
        <Input />
        <Button />
        <Card />
    </>
     
  )
}

export default App
