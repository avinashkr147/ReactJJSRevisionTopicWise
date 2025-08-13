import { useEffect, useState } from 'react'
import  axios from 'axios'  
import Card from './components/Card'
import Header from './components/Header';



// const d  = async ()=> {
//     const response = await  axios.get('https://picsum.photos/v2/list?page=2&limit=10');
//     const data = response.data;
//     // console.log(data);
// }

function App() {
const [users, setUsers] = useState([]);
// console.log(users);

useEffect(() => {
  const fetchData = async () => {
    try {
      const response = await axios.get('https://picsum.photos/v2/list?page=2&limit=20');
      setUsers(response.data);
    } catch (error) {
      console.error("Error fetching data:", error);
    }
  };

  fetchData();
}, []);



return (
  <>
    <Header />
    {users.length > 0 ? (
      users.map((e, id) => {
        return <Card author={e.author} picture={e.download_url} key={id} />;
      })
    ) : (
      'User data not Found'
    )}
  </>
);

}

export default App
