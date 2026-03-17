"use client"

import { useState } from "react"

export default function ChatPage(){

const [input ,setInput]=useState("")
const [response,setResponse]=useState("")

const sendMessage =async ()=>{
  const res=await fetch("/api/chat",{
    method:"POST",
    body:JSON.stringify({
      messages:[
        {
          role: "user",
          content:  input
        }
      ]
    }),
  })
   const text=await res.text()
   setResponse(text);
}

return (
  <div className="p-6 max-w-2xl mx-auto" >
  
  <h1 className="text-2xl font-bold mb-4">
    AI Assistant
  </h1>

  <textarea 
  className="w-full border p-2 mb-4"
  value={input}
  onChange={(e)=>setInput(e.target.value)}
  />

  <button className="bg-blue text-white px-4 py-2 rounded"
  onClick={sendMessage}
  >
   Send
  </button>

  <div className="mt-6 whitespace-pre-wrap">
    {response}
  </div>

  </div>
)

}