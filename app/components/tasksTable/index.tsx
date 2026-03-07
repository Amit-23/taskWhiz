import { Task } from "@/app/types/task";

type TasksProps = {
    tasks:Task[];
    handleDelete:(id:string) => void;
}
const Tasks = ({tasks,handleDelete}:TasksProps) => {

  

   
  return (
    <div>
       { tasks.map((task) => (
        <div key={task.id}>{task.title} <span><button onClick={() => handleDelete(task.id)}>Delete</button></span></div>
        
       ))}
      
    </div>
  )
}

export default Tasks;
