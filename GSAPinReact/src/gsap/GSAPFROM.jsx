import React from 'react';
import {useGSAP} from '@gsap/react';
import gsap from 'gsap';


 export function GSAPFROM() {
    // // todo implemented the gsap.to() method
    useGSAP(() =>{
      gsap.from('#h1', {
            y:500,
            // repeat:-1,
            yoyo:   true,
            duration:1,
            delay:0.5,
            rotation:90
        
      })
    },[])

    //   useGSAP(() =>{
    //   gsap.from('#h1', {
    //         y:500,
    //         // repeat:-1,
    //         yoyo:   true,
    //         duration:1,
    //         delay:0.5,
    //         rotation:90
        
    //   })
    // },[])
     
     // fromto
    useGSAP(() =>{
        gsap.fromTo('#h1', {
              y:100,
             
              duration:1,
            
          
        },
        {
            y:500,
            // repeat:-1,
            yoyo:   true,
            duration:1,
            delay:0.5,
            rotation:90
           
        }
    )
      },[])

    return (
        <>
        <h1 className='text-red-500 bg-green-500 h-16   w-1/6 rounded-3xl ' id='h1'>hello</h1>
            
        </>
    )

}
