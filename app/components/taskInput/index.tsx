import { Task} from '@/app/types/task';
import React, { useState } from 'react'

type props = {
  onAddTask:(task:Task) => void;
}

const TaskInput = ({onAddTask}:props) => {

  const handleAdd = () => {
    const task:Task = {
      id:Date.now().toString(),
      title:input,
      completed:false
    };

    onAddTask(task);
    setInput("");
      
  }

  const [input,setInput] = useState<string>("");
  return (
    <div>
        <input type="text" placeholder='Enter a new task...' value={input} onChange={(e) => setInput(e.target.value)} /> <span><button onClick={handleAdd} >Add task</button></span>
       
    </div>
  )
}

export default TaskInput;
