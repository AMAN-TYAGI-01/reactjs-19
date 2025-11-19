import axios from "axios"
import { useState } from "react"


function Api(){
    const[formdata,setformdata]=useState([])


function datainsert(e){
    const{name,value}=e.target
    setformdata({...formdata,[name]:value})
}

function datasubmit(e){
    axios.post('http://localhost:3000/Practice',formdata)
    .then(alert("data insert !!!!"))
}

    return(
    
    <>
    
    <h1>data insert</h1>
    <form onSubmit={datasubmit}>
    name: <input type="text" name="name" onChange={datainsert}/>
    age: <input type="number" name="age" onChange={datainsert} />
    phone: <input type="tel" name="phone" onChange={datainsert} title="please enter valid mobile number" pattern="[6-9][0-9]{9}" />
    
    <input type="submit" value='aman'/>

    </form>
    </>)
}
export default Api