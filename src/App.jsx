
import { Route,  Routes } from 'react-router-dom'
import './App.css'
import Navbar from './Components/navbar'
import ChatList from './Components/chatList'
import ChatWindow from './Components/chatWindow'
import NewChat from './Components/newChat'


function App() {
  

  return (
    <>
      
      <div className="min-h-screen bg-gray-100 text-gray-900">
        <Navbar />
        <Routes>
          <Route path="/" element={<ChatList />} />
          <Route path="/chat/:id" element={<ChatWindow/>} />
          <Route path="/new" element={<NewChat/>} />
        </Routes>
      </div>
   
    </>
  )
}

export default App
