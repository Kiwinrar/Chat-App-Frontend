import { useEffect, useRef, useState } from "react";

import { useNavigate } from "react-router-dom";
export interface inputBody{
  wsRef: React.RefObject<WebSocket | null>;
  usenameRef: React.RefObject<HTMLInputElement | null>;
  setNamestring?: React.Dispatch<React.SetStateAction<string>>;
  isNameString?: string;
}
export const DashboardComponent=(props:inputBody)=>{
  const navigate = useNavigate();
  const roomIdRef = useRef<HTMLInputElement>(null);
  const [isButtonDisabled, setIsButtonDisabled] = useState(false);
  const [isJoinable, setIsJoinable] = useState(true);
  useEffect(()=>{
    console.log("Dashboard: Creating WebSocket connection");
    const ws = new WebSocket("ws://localhost:8080");
    props.wsRef.current = ws;
    
    ws.onopen = () => {
      console.log("Dashboard: WebSocket connection opened");
    };
    
    ws.onclose = () => {
      console.log("Dashboard: WebSocket connection closed");
    };
    
    ws.onerror = (error) => {
      console.error("Dashboard: WebSocket error:", error);
    };
    
    // Cleanup function
    return () => {
      console.log("Dashboard: useEffect cleanup - WebSocket state:", ws.readyState);
      // Don't close the WebSocket here since we want to keep it for the chat component
    };
  }, [])
  return (
     <>
      <div className='bg-zinc-900 h-screen w-screen'>
        <div className='flex h-full justify-center items-center'>
        <div className='bg-zinc-800 rounded-xl h-fit w-100 py-6'>
          <h1 className='flex items-center justify-center font-medium text-xl text-gray-300'>Join A Chatroom</h1>
          <div className='flex-1 mx-6 my-6'>
            <h1 className='text-gray-300 pb-2'>Username</h1>
            <div className='bg-zinc-700 rounded-4xl'>
              <input ref={props.usenameRef} className='text-gray-300 px-4 py-2 w-full focus:outline-none focus:ring-0' placeholder='John'></input>
            </div>
          </div>
          <div className="flex gap-1 justify-around mx-6 my-4">
              <div onClick={()=>{
                setIsJoinable(true)
              }} className={`text-gray-300 ${isJoinable?"bg-blue-800":"bg-zinc-600"} cursor-pointer flex justify-center w-full py-2 rounded-s-4xl`}>
              Join
            </div>
              <div onClick={()=>{
                setIsJoinable(false)
              }} className={`text-gray-300 ${isJoinable?"bg-zinc-600":"bg-blue-800"} cursor-pointer flex justify-center w-full py-2 rounded-e-4xl`}>
              Create
            </div>
          </div>
          <div className='flex-1 mx-6 my-6'>
            <h1 className='text-gray-300 pb-2'>RoomId</h1>
            <div className='bg-zinc-700 relative flex justify-end items-center rounded-4xl'>
              <div className={`absolute cursor-pointe ${isJoinable?"hidden":""} text-gray-300 bg-blue-800 rounded-4xl`}>
                <div className="px-4 py-2">
                  Generate
                </div>
              </div>
                <input ref={roomIdRef} className='text-gray-300 px-4 py-2 w-full focus:outline-none focus:ring-0' placeholder='123'></input>
            </div>
          </div>
          <div className='mx-6 my-8'>
              <button onClick={ 
                () => {
                  setIsButtonDisabled(c => !c);
                  if (!props.wsRef.current || props.wsRef.current.readyState !== WebSocket.OPEN) {
                    console.warn("WebSocket not ready yet");
                    props.wsRef.current!.onopen = () => {
                      console.log("WebSocket opened, sending join message...");
                      props.wsRef.current?.send(JSON.stringify({
                        type: "join",
                        payload: {
                          userId: props.usenameRef.current?.value,
                          roomId: roomIdRef.current?.value
                        }
                      }));
                      props.setNamestring!(props.usenameRef.current!.value);
                      props.wsRef.current!.onmessage=(event)=>{
                        if(event.data=="success"){
                          navigate('/chat')
                        }
                      }
                    };
                  } else {
                    props.wsRef.current?.send(JSON.stringify({
                      type: "join",
                      payload: {
                        userId: props.usenameRef.current?.value,
                        roomId: roomIdRef.current?.value
                      }
                    }));
                    console.log("this is usernameRef", props.usenameRef.current!.value);
                    props.setNamestring!(props.usenameRef.current!.value);
                    props.wsRef.current!.onmessage=(event)=>{
                      console.log(event.data);
                      if(event.data){
                        navigate('/chat')
                      }
                    }
                  }
                } } className={` text-gray-300 ${isButtonDisabled?"cursor-not-allowed bg-zinc-600":"cursor-pointer bg-blue-800"} py-2 h-full w-full rounded-4xl`}>Submit</button>
          </div>
        </div>
        </div>
      </div>
    </>
  )
}