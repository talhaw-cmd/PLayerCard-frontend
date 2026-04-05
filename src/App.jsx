import React from 'react'
import { useEffect } from 'react'
import axios from 'axios'
import { useState } from 'react'
import "./App.css"
const App = () => {
  const [users, setusers] = useState([])
  const [title, settitle] = useState("")
  const [desc, setdesc] = useState("")
  const [search, setsearch] = useState("")

  const adduser = () => {
    axios.post("https://playercard-backend-production.up.railway.app/add", { title, desc })
      .then(res => {
        alert(`User Added title: ${title}`)
        settitle("")
        setdesc("")
        fetchUsers();
      })
      .catch(err => console.error(err))
  }

  const deluser = (id) => {
    axios.get(`https://playercard-backend-production.up.railway.app/delete/${id}`)
      .then(res => {
        alert(`User deleted ${id}`)
        fetchUsers();

      })
      .catch(err => console.error(err))
  }

  const updateuser = (id) => {
    axios.put(`https://playercard-backend-production.up.railway.app/update/${id}`, { title: title, desc: desc })
      .then(res => {
        alert(`User updated ${id}`)
        fetchUsers();

      })
      .catch(err => console.error(err))
  }

  const fetchUsers = () => {
    axios.get("https://playercard-backend-production.up.railway.app/")
      .then(res => setusers(res.data))
      .catch(err => console.error(err));
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  let filtered = users.filter(user => user.title.toLowerCase().includes(search.toLowerCase()))



  return (
    <>
      <section>

        <div className='div'>
          <h1 className='text-white text-center text-2xl mb-2'>Players <br /> Collection</h1>
          <input type="text" placeholder='Enter Name...'
            value={title}
            onChange={(e) => { settitle(e.target.value) }}
          />
          <input type="text" placeholder='Enter image URL...'
            value={desc}
            onChange={(e) => { setdesc(e.target.value) }}
          />
          <button className='' onClick={adduser} >Add User</button>

        </div>
      </section>


      <div className="div2">
          <div className='flex flex-col justify-center items-center'>
            <input placeholder='Search...' className='' value={search} onChange={(e) => { setsearch(e.target.value) }} type="text" name="" id="" />
            <h1 className='text-gray-400 font-bold my-3'>Sports or Athlete Players</h1>
          </div>
        <ul >


          {
            filtered.length > 0 ? (
              filtered.map((user, index) => {
                return (

                  <li key={user._id}>{user.title}
                    <div className='w-full bg-amber-500 h-[20rem]  overflow-hidden flex'><img src={user.desc} alt="" /></div>
                    <button className='del' onClick={() => { deluser(user._id) }}>Delete User</button>
                    <button className='update' onClick={() => { updateuser(user._id) }}>Update User</button>
                  </li>

                )
              })
            ) : <h2 className='text-gray-500'>No tasks</h2>
          }

        </ul>
      </div>


    </>
  )
}

export default App
