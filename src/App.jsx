import { useState, useEffect } from 'react'
import { ChatInput } from './components/ChatInput';
import './App.css';
import { ChatMessage } from './components/ChatMessage';
import { ChatMessages } from './components/ChatMessages';
import { Chatbot } from 'supersimpledev';

function App(){
  const [chatMessages,setChatMessages] = useState([]);

  useEffect(() => {
    Chatbot.addResponses({
      'goodbye': 'Goodbye. Have a great day!',
      'give me a unique id': function() {
        return `Sure! Here's a unique ID: ${crypto.randomUUID()}`;
      }
    });

  // [] tells useEffect to only run once. We only want to run
  // this setup code once because we only want to add these
  // extra responses once.
  }, []);

  // const [chatMessges,setChatMessages] = array;
  // const chatMessges = array[0];
  // const setChatMessages = array[1];

  return (
  <div className='app-container'>
      {chatMessages.length === 0 && (
        <p className="welcome-message">
          Welcome to the chatbot project! Send a message using the textbox below.
        </p>
      )}
    <ChatMessages 
      chatMessages = {chatMessages}
    />
    <ChatInput 
      chatMessages = {chatMessages}
      setChatMessages = {setChatMessages}
    /> 
  </div>
  );
}

export default App
