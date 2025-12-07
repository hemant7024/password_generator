import React, { useCallback, useEffect, useRef, useState } from "react";

function App() {
  const [length, setLength] = useState(8);
  const [numberAllowed, setNumberAllowed] = useState(false);
  const [charactersAllowed, setCharactersAllowed] = useState(false);
  const[password, setPassword] = useState("");

  const passwordRef = useRef(null);

  
  const passwordGenerator = useCallback(() => {
        let pass = ""
        let str = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz"
        if(numberAllowed) str += "0123456789"
        if(charactersAllowed) str += "!@#$%^&*()_+-={}[]?/~`"

        for(let i = 0; i < length; i++) {
          let char = Math.floor(Math.random() * str.length + 1);
          pass += str.charAt(char);
        }

        setPassword(pass);
  }, [length, numberAllowed, charactersAllowed, setPassword]);

  const copyPasswordToClipboard = useCallback(() => {
    window.navigator.clipboard.writeText(password)
      passwordRef.current?.select(); 
      // passwordRef.current?.setSelectionRange(0, 10); 
      document.execCommand("copy");  

  }, [password])

   useEffect(() => {passwordGenerator()}, [ passwordGenerator])
  return (
    <>  
       <div className="h-screen w-full flex items-center justify-center flex-col gap-10  bg-gray-300">
        <div className="h-[200px] w-[600px] bg-gray-800 rounded-md px-5 py-4">
        <div className=" relative">
          <h5 className=" rounded-md text-xl text-center text-white px-4 py-5 top-0 absolute">Passoword Generator</h5>
        </div>
         <div className="flex justify-between items-center">
           <input className="text-black text-xl outline-none w-full px-5 py-3 mt-15 rounded-lg rounded-r-none bg-white shadow" type="text" 
          placeholder="password"
          ref={passwordRef}
          value={password}
           readOnly
          />
          <button onClick={ copyPasswordToClipboard} className="px-5 py-3 bg-red-500 rounded-lg rounded-l-none mt-15 outline-none text-xl text-white hover:bg-red-400">Copy</button>
         </div>
         <div className="flex items-center  text-sm gap-x-5 mt-5 text-white">
          <div className="flex items-center gap-x-1">
            <input type="range" 
            min={8}
            max={100}
            value={length}
            className="cursor-pointer"
            onChange={(e) => setLength(e.target.value)}/>
            
            <label htmlFor="">Length : {length}</label>
          </div>
          <div className="flex items-center gap-x-1">
            <input type="checkbox" 
            checked={numberAllowed}
            id="numberInput"
            className="cursor-pointer"
            onChange={() => setNumberAllowed(prev => !prev)}/>
            
            <label htmlFor="numberInput">Numbers</label>
          </div>
          <div className="flex items-center gap-x-1">
            <input type="checkbox" 
            checked={charactersAllowed}
            className="cursor-pointer"
            onChange={() => setCharactersAllowed(prev => !prev)}/>
            
            <label htmlFor="">Characters</label>
          </div>
         </div>
        </div>

       </div>
    </>
  )
}

export default App;
