import { useState } from 'react';
import { Chatbot } from 'supersimpledev'
import LoadingSpinner from '../assets/loading-spinner.gif';
import './ChatInput.css';

export function ChatInput({chatMessages, setChatMessages}){

  const [inputText, setInputText] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  function saveInputText(){
    // console.log(event.target.value);
    setInputText(event.target.value);
  }

  async function sendMessage(){
    // console.log(inputText);
    if(isLoading || inputText === ''){
      return;
    }
    setIsLoading(true);
    setInputText('');

    const newChatMessages = [
      ...chatMessages,
      {
        message: inputText,
        sender:'user',
        id: crypto.randomUUID()
      }
    ];

    setChatMessages([
      ...newChatMessages,
      {
        message: <img src={LoadingSpinner} className="loading-spinner" />,
        sender: 'robot',
        id: crypto.randomUUID()
      }
    ]);

    const response = await Chatbot.getResponseAsync(inputText);
    setChatMessages(newChatMessages);
    
    // console.log(response);
    setChatMessages([
      ...newChatMessages,
      {
        message: response,
        sender:'robot',
        id: crypto.randomUUID()
      }
    ]);
    
    setIsLoading(false);
  }

  function handleKeyDown(event){
    if(event.key === 'Enter'){
      sendMessage();
    }else if(event.key === 'Escape'){
      setInputText('');
    }
  }

  return (
    <div className='chat-input-container'>
      <input 
        placeholder="Send a message to Chatbot" 
        size="30" 
        onChange={saveInputText}
        onKeyDown={handleKeyDown}
        value = {inputText}
        className='chat-input'
      />
      <button 
        onClick={sendMessage}
        className = 'send-button'
      >Send</button>
    </div>
  );
}