import React from "react";
import AddTask from "./Components/AddTask";
import ListTask from "./Components/ListTask";

function App() {
  return (
    <div>
      <h1>Redux ToDo App ✅</h1>
      <AddTask />
      <ListTask />
    </div>
  );
}

export default App;