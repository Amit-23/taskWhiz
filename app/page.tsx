'use client';
import React, { useMemo, useState } from 'react'

import { Task, TaskFilter } from './types/task';
import FilterTabs from './components/filterTabs';
import Header from './components/header';
import Tasks from './components/tasksTable';
import TaskInput from './components/taskInput';

const page = () => {

  const [tasks,setTasks] = useState<Task[]>([
  ]);

  const [filter,setFilter] = useState<TaskFilter>('all');

    const handleDelete = (id:string) => {

      const newTasks = tasks.filter((task:Task) => task.id !== id);
      setTasks(newTasks);

      console.log(id)
        
    }

  const handleAddTask = (task:Task) => {
    setTasks((prevTasks) => [...prevTasks,task]);
  };

  const filteredTasks = useMemo(() => {
    if(filter === 'completed'){
      return tasks.filter(tasks => tasks.completed)
    }

    if(filter === 'pending'){
      return tasks.filter(tasks => !tasks.completed)

    }

    return tasks
  },[tasks,filter]);

  return (
    <div style={{maxWidth: 600, margin: '40px auto'}}>

      <Header/>
      <FilterTabs
      currentFilter={filter}
      onChangeFilter={setFilter}
      />
      <TaskInput onAddTask={handleAddTask}/>
      <Tasks tasks={filteredTasks} handleDelete={handleDelete}/>




    </div>
  )
}

export default page
