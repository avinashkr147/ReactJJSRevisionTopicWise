 export const Postdata =   async  () => {
   const Response =  await fetch(`https://jsonplaceholder.typicode.com/posts`);
    return  await Response.json()

 }
 