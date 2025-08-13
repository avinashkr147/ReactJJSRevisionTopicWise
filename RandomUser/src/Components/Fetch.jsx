import React from 'react'
export default function Fetch(){

  fetch('https://api.freeapi.app/api/v1/public/meals?page=1&limit=10&query=rice')
    .then((results) => {
      return results.json();
    })
    .then((data) => {
      console.log(data);
      // Access your data here
    });
}

Fetch();