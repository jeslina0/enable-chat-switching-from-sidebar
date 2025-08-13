import React from "react";

const Sidebar = ({ topics, onSelectTopic }) => {
  return (
    <div className="sidebar">
      <h3>Topics</h3>
      {topics.map((topic) => (
        <button key={topic} onClick={() => onSelectTopic(topic)}>
          {topic}
        </button>
      ))}
    </div>
  );
};

export default Sidebar;
