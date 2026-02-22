import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faTrashCan } from '@fortawesome/free-solid-svg-icons'
import TodoItem from "./TodoItem";
import AddTaskForm from "./AddTaskForm";
import Modal from "./Modal";
import { useState } from "react";
import { nanoid } from "nanoid";


function App() {
    const [taskList, setTaskList] = useState([
        { id: "todo-0", name: "Eat", isComplete: false },
        { id: "todo-1", name: "Sleep", isComplete: false },
        { id: "todo-2", name: "Repeat", isComplete: false }
    ]);

    function addTask(name) {
        const newTask = { id: nanoid(), name: name, isComplete: false };
        const taskListClone = [ ...taskList, newTask ];
        setTaskList(taskListClone);
    }

    function toggleTaskCompleted(id) {
      const updatedTasks = taskList.map((task) => {
        if (id === task.id) {
          return { ...task, isComplete: !task.isComplete };
        } else {
          return task;
        }
      });
      setTaskList(updatedTasks);
    }

    function trashTaskCompleted(id) {setTaskList(taskList.filter(task => task.id !== id));}

    const [isModalOpen, setIsModalOpen] = useState(false);

    return (
        <main className="m-4">
            <button
               onClick={() => setIsModalOpen(true)}
               className="rounded-md bg-blue-500 hover:bg-blue-600 active:bg-blue-800 p-2 m-2"
            >
               New Task
            </button>

            <section>
                <h1 className="text-xl font-bold">To do</h1>
                <ul>
                    {taskList.map(task => (
                        <li key={task.id}>
                            <TodoItem
                                id={task.id}
                                name={task.name}
                                isComplete={task.isComplete}
                                onToggleTask={toggleTaskCompleted}
                                onTrashTask={trashTaskCompleted}
                            />
                        </li>
                    ))}
                </ul>
            </section>

            <Modal
               headerLabel="New Task"
               isOpen={isModalOpen}
               onCloseRequested = {() => setIsModalOpen(false)}
            >
               <AddTaskForm
                    onNewTask={
                        (task) => {
                            addTask(task)
                            setIsModalOpen(false)
                       }
                    }
               />
            </Modal>

        </main>
    );
}

export default App;



