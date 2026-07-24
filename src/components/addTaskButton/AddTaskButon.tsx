import React from "react";
import "./AddTaskButton.css";

interface AddTaskButtonProps {
  onClick: () => void;
}

export const AddTaskButton = ({ onClick }: AddTaskButtonProps) => {
  return (
    <button
      className="fab-button"
      data-testid={"add-task-button"}
      onClick={onClick}
    >
      +
    </button>
  );
};
