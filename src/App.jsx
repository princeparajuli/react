import React from "react";
import User from "./components/User"; 
 // ← points to the file inside components folder

function App() {
  return (
    <div>
      <User userName="prince parajuli" descp="he is good boy" />  
      <User userName="john doe" descp="he is nice guy" />  
      <User userName="jane smith" descp="she is awesome girl" />  
      
    </div>
  );
}

export default App
