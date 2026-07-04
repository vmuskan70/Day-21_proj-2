import React, { useState } from 'react'
import Home from './Home';
import Login from './Login';
function hello(){
  console.log("I am clicked...");
  alert("Helllooo...")
}
function greeting(name){
  alert("Good Morning"+ name)
}
function App() {
 
  const [name,setName]=useState("");
  const [pass1,setPass1]=useState("");
  const [pass2,setPass2]=useState("");
  const[result,setResult]=useState(false);
  return (
<>
<input type="password" onChange={(e)=>{
  setPass1(e.target.value)
}}/>
<input type="password" onChange={(e)=>{
  setPass2(e.target.value)
}}/>
<input type="text" onChange={(e)=>{setName(e.target.value);}} />
<br /><br/>
<button onClick={()=>{greeting(' Muskan ')
}}>
Greet
</button>

<button onMouseEnter={(hello)=>{
  console.log("entered...")
}}>
  click
</button>
<button onClick={(hello)=>{
  console.log("CLICKED...")
}}>
  called
</button>
<button onClick={()=>{
  console.log("CLICKED...")
}}>
  press
</button>
<button onClick={()=>{
  setResult(true)
}}>Login</button>
<button onClick={()=>{
  setResult(false)
}}>Logout</button>
{/* <button onClick={hello()}>
  I am calling function
</button> */}
<h1>Hello {name}</h1>
{/* <h1>
  {pass1===pass2?"Password Matched":"Password does not matched"}
</h1> */}
{result?<Home/>:<Login/>}

</>
  )
}

export default App