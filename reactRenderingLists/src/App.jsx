import { useState } from 'react'
import { people } from './Components/data.jsx';
import { getImageUrl } from './Components/utils.jsx';
import './App.css'
  //Rendering data from arrays 
/*
1.Say that you have a list of content.(Using map iteration)

<ul>
  <li>Creola Katherine Johnson: mathematician</li>
  <li>Mario José Molina-Pasquel Henríquez: chemist</li>
  <li>Mohammad Abdus Salam: physicist</li>
  <li>Percy Lavon Julian: chemist</li>
  <li>Subrahmanyan Chandrasekhar: astrophysicist</li>
</ul>

The only difference among those list items is their contents, their data.
 You will often need to show several instances of the same component using
  different data when building interfaces: from lists of comments 
  to galleries of profile images. In these situations, you can store
   that data in JavaScript objects and arrays 
and use methods like map() and filter() to render lists of components from them.

 we go to  the solution  stepWise : --->
 Break it into Difference part =>>
    *1 Move the data into array   --->

    const listOfItems = [
 " Creola Katherine Johnson: mathematician",
 " Mario José Molina-Pasquel Henríquez: chemist",
 " Mohammad Abdus Salam: physicist",
 " Percy Lavon Julian: chemist",
 " Subrahmanyan Chandrasekhar: astrophysicist",

]

2* Map the people members into a new array of JSX nodes, listItems  --->
 const listOfItems =  people.map(
   person => <li>{person}</li>
   )

  3* Return listItems from your component wrapped in a <ul>:
  return <ul>{listOfItems}</ul>

*/

// function App() {
// const people = [
//  " Creola Katherine Johnson: mathematician",
//  " Mario José Molina-Pasquel Henríquez: chemist",
//  " Mohammad Abdus Salam: physicist",
//  " Percy Lavon Julian: chemist",
//  " Subrahmanyan Chandrasekhar: astrophysicist",
// ]

//     map()
//  const listItems =  people.map(
//      person =><li>{person}</li>
//     )
//   return (
//     <ul>{listItems}</ul>
//   )
// }

// // filter Iteration   

// // 2.  Filtering arrays of items  

// const people = [{
//   id: 0,
//   name: 'Creola Katherine Johnson',
//   profession: 'mathematician',
// }, {
//   id: 1,
//   name: 'Mario José Molina-Pasquel Henríquez',
//   profession: 'chemist',
// }, {
//   id: 2,
//   name: 'Mohammad Abdus Salam',
//   profession: 'physicist',
// }, {
//   id: 3,
//   name: 'Percy Lavon Julian',
//   profession: 'chemist',  
// }, {
//   id: 4,
//   name: 'Subrahmanyan Chandrasekhar',
//   profession: 'astrophysicist',
// }]; 


const chemists = people.filter(person =>
  person.profession === 'chemist'
);

// export default chemists ;

export default function List(){
  const chemists = people.filter(
     person => person.profession === 'chemist'
  );

  const listItems = chemists.map(
    person => 
      <li>
        <img 
        src={getImageUrl(person)}
        alt={person.name} />
        <p>
        <b>{person.name}:</b>
        {' ' + person.profession + ''}
        </p>

      </li>
  )
  return <ul>{listItems}</ul>
};


