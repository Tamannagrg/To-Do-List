import React, { useState } from "react";
import "../index.css"

function Todo() {
  const [task, setTask] = useState("");
  const [tasks, setTasks] = useState([]);

  function addTask(){
    if (task !== "") {
      setTasks([...tasks, task]);
      setTask("");
    }
  };

  function deleteTask(index){
    const newTasks = tasks.filter((_, i) => i !== index);
    setTasks(newTasks);
  };

  return (
    <div className="App">
      <h1>ToDo List</h1>
      <div className="task">
      <input className="taskBar" 
        type="text" 
        placeholder="Enter task..." 
        value={task} 
        onChange={(e) => setTask(e.target.value)} 
      />
      <button id="addButton" onClick={addTask}>Add Task</button>
      </div>

      <ul>
        {tasks.map((t, i) => (
          <li key={i} className="taskItem">
            <span className="taskText">{t} </span>
            <button id= "taskButton" onClick={() => deleteTask(i)}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Todo;
