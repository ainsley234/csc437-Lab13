import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faTrashCan } from '@fortawesome/free-solid-svg-icons'

function TodoItem({ id, name, isComplete, onToggleTask, onTrashTask }) {
    return (
    <div>
        <label>
            <input
                type="checkbox"
                className="accent-blue-600"
                checked={isComplete}
                onChange={() => onToggleTask(id)}
            />
            <span className={isComplete ? "line-through" : ""}>{name}</span>
        </label>
        <button
            title={"Trash"}
            onClick={() => onTrashTask(id)}
        >

            <FontAwesomeIcon
                icon={faTrashCan}
                className="text-gray-500"
            />
        </button>
    </div>
    );
}

export default TodoItem;
