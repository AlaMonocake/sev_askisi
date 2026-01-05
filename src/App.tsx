import './App.css'
import Header from "./components/Header.tsx";
import * as React from "react";
import InputField from "./components/InputField.tsx";
import User from "./components/User.tsx";
import Messages from "./components/Messages.tsx";

function App() {
  const [input, setInput] = React.useState("");
  const [messages, setMessages] = React.useState<string[]>([]);
const username:string= "UwU";

  const handleSend = () => {

    setMessages((prev) => [...prev, input]);
    setInput("");
  };

  return (
    <>
    <Header username={username} />
      <div className="border-rose-400 bg-slate-800 flex">
        <User name="Tralala" lastMessage="Hello..." />
        <Messages content={messages}/>
      </div>

      <div className="bg-slate-800 pl-5">
        <InputField value={input} onChange={(e) => setInput(e.target.value)}/>
      <button  className="rounded-xl bg-red-800 p-2 text-white" onClick={handleSend}>Send</button>
    </div>
    </>
  )
}

export default App
