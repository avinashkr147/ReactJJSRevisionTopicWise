// Notice that some of the Item components have their isPacked prop set
//  to true instead of false.
//  1. You want to add a checkmark (✅) to packed items if isPacked={true}.



function Item({ name, isPacked }) {
  if (isPacked) {
    return <li className="item">{name} ✅</li>;
  } else {
    return <li className="item">{name} ❌</li>;

  }
}
  
   //2. return only  false item with the help of null 

// function Item({ name, isPacked }) {
//   if (isPacked) {
//    return null
//   } else {
//     return <li className="item">{name} ❌</li>;

//   }
// }


// 3.With the help of   ternary Operator

// function Item({ name, isPacked }) {
//   if (isPacked) {

//     return <li className="item">{isPacked ? name + '✅': name } </li>;

//   }
// }


// 4. Add delete strikeThrough mark by the conditional statement.

// function Item({ name, isPacked }) {
//   if (isPacked) {
//     <del>

//       <li className="item">{name} ✅</li>;
//     </del>
//   } else {
//     return <li className="item">{name} ❌ </li>;

//   }
// }


function PackingList() {
  return (
    <section>
      <h1>Sally Ride's Packing List</h1>
      <ul>
        <Item
          isPacked={true}
          name="Space suit"
        />
        <Item
          isPacked={true}
          name="Helmet with a golden leaf"
        />
        <Item
          isPacked={false}
          name="Phic ti Tam"
        />

        
      </ul>
    </section>
  );
}

/*
Challenge 2 of 3: Show the item importance with && 
In this example, each Item receives a numerical importance prop. Use the && operator to render “(Importance: X)” in italics, but only for items that have non-zero importance. Your item list should end up looking like this:

Space suit (Importance: 9)
Helmet with a golden leaf
Photo of Tam (Importance: 6)  */






 
  // 1. normal 
    
//  function PackingList2() {
//   function Item({ name, importance }) {
//     return (
//       <li className="item">
//         {name}
//       </li>
//     );
//   }
//       return (
//         <section>
//           <h1>Sally Ride's Packing List</h1>
//           <ul>
//             <Item 
//               importance={9} 
//               name="Space suit" 
//             />
//             <Item 
//               importance={0} 
//               name="Helmet with a golden leaf" 
//             />
//             <Item 
//               importance={6} 
//               name="Photo of Tam" 
//             />
//           </ul>
//         </section>
//       );
//     }
    



// 2. Conditon applied.

   function PackingList2() {
      function Item({ name, importance }) {
        if (importance) {
          return <strong>{name}</strong>
        }
        
        return null
      }
          return (
            <section>
              <h1>Sally Ride's Packing List</h1>
              <ul>
                <Item 
                  importance={0} 
                  name="Space suit" 
                />
                <Item 
                  importance={2} 
                  name="Helmet with a golden leaf" 
                />
                <Item 
                  importance={0} 
                  name="Photo of Tam" 
                />
              </ul>
            </section>
          );
        }
        
    

export default PackingList2
