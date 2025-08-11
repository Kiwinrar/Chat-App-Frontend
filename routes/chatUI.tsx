import { useEffect, useState } from "react";
import { SendButtonComponent } from "../icons/sendbutton";
import { type inputBody } from "./dashboard";
import { useRef } from "react";
type outputBody = {
  userId: string;
  message: string;
};
export const ChatUIComponent = (props: inputBody) => {
  const [isMessages, setIsMessages] = useState<outputBody[]>([]);
  console.log(props.usenameRef.current?.value);
  console.log(props.isNameString);
  const usernameRef = props.isNameString;
  const messageRef = useRef<HTMLTextAreaElement>(null);
  useEffect(() => {
    console.log("from the chatUI", props.wsRef.current?.readyState);
    if (props.wsRef.current) {
      console.log("inside the 1st loop");
      props.wsRef.current.onmessage = (event) => {
        console.log("Inside the loop", event.data);
        const cleanedMsg = JSON.parse(event.data);
        console.log(cleanedMsg);
        setIsMessages((m) => [...m, cleanedMsg]);
      };
    }

    return () => {
      props.wsRef.current?.close();
    };
  }, []);
  const getFirstLetter = (userId: string) => {
    const match = userId.match(/[a-zA-Z]/);
    return match ? match[0].toUpperCase() : "?";
  };
  return (
    <>
      <div className="w-full h-screen bg-zinc-900 py-4">
        {/* <div className="flex justify-center py-6">
          <h1 className="text-gray-300 text-2xl font-extrabold">RoomId 21</h1>
        </div> */}
        <div className="px-4 h-fit relative">
          <div className="min-h-145 h-full bg-zinc-800 w-full rounded-se-lg rounded-ss-lg overflow-auto scrollbar scrollbar-thumb-zinc-700 ">
            <div id="inside-one" className="flex-1 w-full h-full py-2 px-4">
              {isMessages.map((messages) => (
                <div
                  className={`px-2 py-1 flex ${
                    usernameRef == messages.userId ? "justify-end" : ""
                  }`}>
                  {usernameRef == messages.userId ? (
                    <div className="flex">
                      <div
                        onClick={() => {
                          console.log(usernameRef + "___" + messages.userId);
                        }}
                        className={`text-white text-md px-4 py-1 rounded-2xl w-fit h-fit max-w-100 ${
                          usernameRef == messages.userId
                            ? "bg-blue-800"
                            : "bg-zinc-600"
                        }`}>
                        {messages.message}
                      </div>
                      <div className="flex pl-1 text-sm text-gray-400 items-end pt-4">
                        <div className="h-6 w-6 bg-slate-700 flex justify-center rounded-4xl items-center">
                          {getFirstLetter(messages.userId)}
                        </div>
                      </div>
                    </div>
                  ) : (
                    <div className="flex">
                      <div className="flex pr-1 text-sm text-gray-400 items-end pt-4">
                        <div className="h-6 w-6 bg-slate-700 flex justify-center rounded-4xl items-center">
                          {getFirstLetter(messages.userId)}
                        </div>
                      </div>
                      <div
                        onClick={() => {
                          console.log(usernameRef + "___" + messages.userId);
                        }}
                        className={`text-white text-md px-4 py-1 rounded-2xl w-fit h-fit max-w-100 ${
                          usernameRef == messages.userId
                            ? "bg-blue-800"
                            : "bg-zinc-600"
                        }`}>
                        {messages.message}
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
          <div className="h-18  w-full  bg-zinc-800 rounded-es-lg rounded-ee-lg flex items-center">
            <div className=" mx-10 w-full">
              <div className="relative flex justify-end items-center">
                <div className="absolute bg-blue-800 px-4 py-4 mr-2 rounded-4xl cursor-pointer"></div>
                <div
                  onClick={() => {
                    console.log(messageRef.current?.value);
                    props.wsRef.current?.send(
                      JSON.stringify({
                        type: "chat",
                        payload: {
                          message: messageRef.current?.value,
                          userId: usernameRef,
                        },
                      })
                    );
                    messageRef.current!.value = "";
                    messageRef.current?.focus();
                  }}
                  className="absolute  text-white px-4 cursor-pointer">
                  <SendButtonComponent />
                </div>
                <textarea
                  ref={messageRef}
                  className="bg-zinc-700 text-white w-full rounded-4xl px-6 overflow-ellipsis scrollbar text-sm resize-none focus:outline-none focus:ring-none min-h-12 max-h-12 py-3 "
                  placeholder="message"
                  rows={1}
                  onInput={(e) => {
                    const target = e.target as HTMLTextAreaElement;
                    target.style.height = "auto";
                    target.style.height = target.scrollHeight + "px";
                  }}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" && !e.shiftKey) {
                      e.preventDefault();
                      console.log(messageRef.current?.value);
                      props.wsRef.current?.send(
                        JSON.stringify({
                          type: "chat",
                          payload: {
                            message: messageRef.current?.value,
                            userId: usernameRef,
                          },
                        })
                      );
                      messageRef.current!.value = "";
                      messageRef.current!.style.height = "auto";
                      messageRef.current?.focus();
                    }
                  }}
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};
