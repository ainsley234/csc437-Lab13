import { useState } from 'react';

function AddTaskForm({ onNewTask }) {
    const [textEntry, setTextEntry] = useState("");

    function handleButtonClicked() {
      onNewTask(textEntry);
      setTextEntry("");
    }

    return (
        <div>

            <input
                placeholder="New task name"
                aria-label="New task name"
                className="rounded-md border-2 p-2 border-blue-500"
                value={textEntry}
                onChange={(e) => setTextEntry(e.target.value)}
            />
            <button
                onClick={handleButtonClicked}
                className="rounded-md bg-blue-500 hover:bg-blue-600 active:bg-blue-800 p-2.5 m-2"
            >
                Add task
            </button>
        </div>
    );
}

export default AddTaskForm;
