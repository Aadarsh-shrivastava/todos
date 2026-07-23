import React from "react";
import { useState } from "react";
import { Task } from "../../types/Task";
import bin from "../../assets/bin.svg";
import "./TaskListItem.css";

export interface TaskListItemHandle {
  focusInput: () => void;
}

interface TaskListItemProps {
  task: Task;
  onDelete: (taskId: string | number) => void;
  onUpdate: (task: Task) => void;
}

export const TaskListItem = ({
  task,
  onDelete,
  onUpdate,
}: TaskListItemProps) => {
  const [newTaskName, setNewTaskName] = useState<string>(task.title);
  const [isEditing, setIsEditing] = useState<boolean>(false);

  const handleCheck = (updatedTask: Task) => {
    onUpdate({ ...task, completed: !updatedTask.completed });
  };

  const handleSave = (newTaskName: string, task: Task) => {
    if (newTaskName.trim() && newTaskName !== task.title) {
      onUpdate({ ...task, title: newTaskName });
    } else {
      setNewTaskName(task.title);
    }
    setIsEditing(false);
  };

  const handleEdit = () => {
    if (!task.completed) {
    setIsEditing(true);
    };
  };

  return (
    <div className="task-list-item">
      <div className="list-item-title-checkbox">
        <input
          checked={task.completed}
          className="checkbox"
          data-testid={`task-list-item-checkbox-${task.id}`}
          type="checkbox"
          onChange={() => handleCheck(task)}
        />
        <div className="input-container" onClick={handleEdit}>
          {isEditing ? (
            <input
              autoFocus
              className="editable-task-input"
              data-testid={`task-list-item-input-${task.id}`}
              type="text"
              value={newTaskName}
              onBlur={() => handleSave(newTaskName, task)}
              onChange={(e) => setNewTaskName(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  handleSave(newTaskName, task);
                }
              }}
            />
          ) : (
            <span
              className={`task-name ${task.completed ? "strike-through" : ""}`}
              data-testid={`task-list-item-span-${task.id}`}
            >
              {newTaskName}
            </span>
          )}
        </div>
      </div>
      {onDelete && (
        <div className="task-list-buttons">
          <img
            alt="Delete task"
            className="bin-icon unselectable"
            data-testid={`task-list-item-bin-${task.id}`}
            src={bin}
            onClick={() => onDelete(task.id)}
          />
        </div>
      )}
    </div>
  );
};
