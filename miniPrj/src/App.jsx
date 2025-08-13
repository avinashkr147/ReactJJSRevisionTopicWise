import { useState } from 'react'
import './App.css'
import { sculptureList } from './data.js';

function App() {
   const [index, setIndex] = useState(0)
   const [showMore, setShowMore] = useState(false);
   const hasNext = index < sculptureList.length - 1;   // for conditional statement
  //  console.log(hasNext)

  // function for next button
function handleNextClick(){
  if (hasNext) {
    setIndex(index + 1);
  } else {
    setIndex(index)
  }

}

  // function for next button
  function handleMoreClick() {
    setShowMore(!showMore);
  }

let sculpture = sculptureList[index];



 
  return (
    < >
      <section className='bg-blue-500 h-fit  w-5xl '>
        <button type='button ' className='mx-3.5 my-3 ' onClick={handleNextClick}>Next</button>
        <h2>{sculpture.name} by {sculpture.artist}</h2>
        <p>{index + 1} of {sculptureList.length}</p>
        <button type='button'  className='mx-3.5 my-3 ' 
        onClick={handleMoreClick}
        >{showMore ? 'Hide' : 'Show'} Details</button>
        {showMore && <p>{sculpture.description}</p>}
       <div className='flex content-center justify-center items-center' >
       <img src={sculpture.url}
          alt={sculpture.alt}
        />
        </div> 

      </section>
    </>

  )
}

export default App
