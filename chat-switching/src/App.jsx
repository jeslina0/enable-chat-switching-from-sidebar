import React, { useState } from "react";
import Sidebar from "./components/Sidebar";
import Chatbot from "./Chatbot";
import "./App.css";

function App() {
  const [selectedTopic, setSelectedTopic] = useState("General");

  const topics = ["General", "Help", "Contact", "Feedback"];

  return (
    <div className="app">
      <Sidebar topics={topics} onSelectTopic={setSelectedTopic} />
      <Chatbot topic={selectedTopic} />
    </div>
  );
}

export default App;
