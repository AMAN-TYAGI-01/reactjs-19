import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Home from './Home'
import About from './About'
import Api from './Api'



function App() {
  const[data,setdata]=useState({
    name:"maitretech",
    age:22
  })

  const[ab,setab]=useState({
    add:"t-36 bairagarh bhopal",
    pincode:462028
  })
   

  return (
    <>
    

<Home dataname={data.name} dataage={data.age}/>
<About aboutadd={ab.add} aboutpin={ab.pincode}/>
<Api/>
    </>
  )
}

export default App
