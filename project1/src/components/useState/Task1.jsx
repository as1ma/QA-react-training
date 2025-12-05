import {useState, useRef} from 'react';

function Task1() {

    let [toDoList, setToDoList] = useState([])
    // let [task, setTask] = useState("")
    let textRef = useRef(null)

    const handleAddTask = () => {
        let newList = [...toDoList, textRef.current.value]
        setToDoList(newList)
        textRef.current.value=""
        textRef.current.focus()
    }

    const deleteTask = (item) => {
        setToDoList(toDoList.filter((task) => task !== item))
    }

    return(
        <div>
            <h1>To Do List</h1>
            <input 
                type="text" 
                placeholder="Enter Task" 
                ref={textRef}
            />
            <input 
            type="button" 
            value="Add" 
            onClick={handleAddTask}/>
            <br/>
            <ul>
                {toDoList.map((item) => (
                    <li> 
                        {item}
                        <input type="button" value="Delete" onClick={()=>deleteTask(item)}/>
                    </li>
                ))}
            </ul>
        </div>
    )
}

export default Task1;