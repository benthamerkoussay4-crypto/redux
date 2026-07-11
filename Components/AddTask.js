import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { addTask } from "../JS/Actions/actions";

const AddTask = () => {
  const [description, setDescription] = useState("");
  const dispatch = useDispatch();

  const handleAdd = () => {
    dispatch(
      addTask({
        id: Date.now(),
        description,
        isDone: false,
      })
    );
    setDescription("");
  };

  return (
    <div>
      <input
        type="text"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
        placeholder="Add new task"
      />
      <button onClick={handleAdd}>Add</button>
    </div>
  );
};

export default AddTask;