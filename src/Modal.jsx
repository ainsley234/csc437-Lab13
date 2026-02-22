import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faTrashCan } from '@fortawesome/free-solid-svg-icons'
import { useRef, useEffect } from 'react';


function Modal({ headerLabel, isOpen, onCloseRequested, children }) {
    const inputRef = useRef(null);

    useEffect(() => {
        function handleClickOutside(event) {
            if (isOpen && inputRef.current && !inputRef.current.contains(event.target)) {
                onCloseRequested();
            }
        }

        document.addEventListener("mousedown", handleClickOutside);

        return () => document.removeEventListener("mousedown", handleClickOutside);

    }, [isOpen, onCloseRequested]);

    if (!isOpen) return null;

    return (
        <div className="flex items-center justify-center fixed inset-0 w-screen h-screen bg-gray-500/50">
            <div ref={inputRef} className="bg-white p-10">
                <headerLabel className="flex justify-between items-start mb-2">
                    <div className="">
                        {headerLabel}
                    </div>

                    <button
                        title={"Close"}
                        onClick={() => onCloseRequested()}
                        className="text-gray-400"
                        aria-label="Close"
                    >
                        X
                    </button>
                </headerLabel>

                {children}
            </div>
        </div>
    );
}

export default Modal;
