import { use, useEffect, useRef, useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { useCallback } from 'react';

function App() {
const [length,setLength]=useState(8);
const [numberallowed,setNumberAllowed]=useState(false);
const [charallowed,setCharAllowed]=useState(false);
const [password,setPassword]=useState("");
const [pressedbtn,setPressedButton]=useState(false);

const passwordRef=useRef(null);

const mypass=useCallback(()=>{
  let pass="";
  let str="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz"
  if(numberallowed){
    str+="0123456789";
  }
  if(charallowed){
    str+="@#$%^&()_+*<>!";
  }
  for (let i = 1; i <=length; i++) {
          let index=Math.floor(Math.random()*str.length +1);
          pass+=str.charAt(index);
}
  setPassword(pass);

},[length,numberallowed,charallowed,setPassword])

const copytoClipboard=useCallback(()=>{
    passwordRef.current.select();
    // passwordRef.current.setSelectionRange(0,6);
    window.navigator.clipboard.writeText(password);
    setPressedButton(true);
    setTimeout(()=>{
      setPressedButton(false);
    },400)
},[password])

useEffect(()=>{
  mypass();
},[length,numberallowed,charallowed,mypass])

  return (
    <div className='min-h-screen bg-black flex items-start justify-center'>
        <div className='w-full max-w-md rounded-md shadow-md bg-amber-500 px-4 py-4 mx-auto my-12 text-black'> 
              <h1 className='text-center my-3'>PASSWORD GENERATOR</h1>
              <div className='flex shadow rounded-lg overflow-hidden mb-4 bg-white'>
                <input
                type='text'
                value={password}
                className='w-full outline-none px-3 py-1'
                placeholder='password'
                readOnly
                ref={passwordRef}
              
                ></input>
                <button className={`outline-none  px-3 py-2.5 text-white cursor-pointer ${pressedbtn?"bg-green-600":" bg-rose-800"}`} onClick={copytoClipboard}  >copy</button>
              </div>
              <div className='flex text-sm gap-x-2'>
              <div className='flex items-center gap-x-1'>
                <input 
                type='range'
                min={6}
                max={100}
                value={length}
                className='cursor-pointer'
                onChange={(e)=>setLength(e.target.value)}
                
                
                />
                <label>Length:{length}</label>
              </div>
              
              <div className='flex items-center gap-x-1'>
                <input 
                type='checkbox'
                defaultChecked={numberallowed}
                onChange={()=>setNumberAllowed((prev)=>!prev)}
                />
                <label> Numbers</label>
              </div>
              <div className='flex items-center gap-x-1'>
                <input 
                type='checkbox'
                defaultChecked={charallowed}
                onChange={()=>setCharAllowed((prev)=>!prev)}
                 />
                 <label>Characters</label>
              </div>
              </div>
        </div>
        </div>
  
  )
}

export default App
