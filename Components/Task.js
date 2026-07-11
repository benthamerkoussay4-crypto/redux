import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { toggleTask, editTask } from "../JS/Actions/actions";

const Task = ({ task }) => {
  const dispatch = useDispatch();
  const [editMode, setEditMode] = useState(false);
  const [newDesc, setNewDesc] = useState(task.description);

  return (
    <div>
      {editMode ? (
        <>
          <input
            value={newDesc}
            onChange={(e) => setNewDesc(e.target.value)}
          />
          <button
            onClick={() => {
              dispatch(editTask(task.id, newDesc));
              setEditMode(false);
            }}
          >
            Save
          </button>
        </>
      ) : (
        <>
          <span
            style={{
              textDecoration: task.isDone ? "line-through" : "none",
            }}
          >
            {task.description}
          </span>

          <button onClick={() => dispatch(toggleTask(task.id))}>
            Done
          </button>

          <button onClick={() => setEditMode(true)}>
            Edit
          </button>
        </>
      )}
    </div>
  );
};

export default Task;