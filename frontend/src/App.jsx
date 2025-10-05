
import Chat from './components/Chat';
import './App.css';
import { io } from "socket.io-client";

const socket = io("http://localhost:3000");


function App() {
  return (
    <div>
      <h1 style={{ textAlign: 'center', marginTop: '24px' }}>AI Chat</h1>
      <Chat socket={socket} />
    </div>
  );
}

export default App;
