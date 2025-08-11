import './App.css';
import { Routes, BrowserRouter, Route} from 'react-router';
import {DashboardComponent} from '../routes/dashboard'
import {ChatUIComponent} from '../routes/chatUI'
import { useRef, useState} from 'react';
function App() {
  const wsRef = useRef<WebSocket | null>(null);
  const usernameRef = useRef<HTMLInputElement>(null);
  const [isNameString, setIsNameString] = useState<string>('');
  return (
    <BrowserRouter>
      <Routes>
        <Route path='/join' element={<DashboardComponent wsRef={wsRef} usenameRef={usernameRef} setNamestring={setIsNameString}/>}/>
        <Route path='/chat' element={<ChatUIComponent wsRef={wsRef} usenameRef={usernameRef} isNameString={isNameString} />}/>
      </Routes>
    </BrowserRouter>
  )
}

export default App
