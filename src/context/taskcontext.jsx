import React, { createContext, useContext, useState } from 'react';

const initialState = {
    tasks: [
        { id: 1, title: 'Sample Task', description: 'This is a sample task', completed: true },
        { id: 2, title: 'Build Project', description: 'Create portfolio', completed: false }
    ],
    filter: 'all'
};

const useTaskManager = () => {
    const [tasks, setTasks] = useState(initialState.tasks);
    const [filter, setFilter] = useState(initialState.filter);

    const addTask = (taskData) => {
        setTasks((prevTasks) => [
            ...prevTasks,
            {
                id: Date.now(),
                completed: false,
                ...taskData
            }
        ]);
    }

    const deleteTask = (taskId) => {
        setTasks(prevTasks =>
            prevTasks.filter(task =>
                task.id !== taskId))
    }

    const setTaskFilter = (newFilter) => {
        setFilter(newFilter)
    }

    const toggleTask = (taskId) => {
        setTasks(prevTasks =>
            prevTasks.map(task =>
                task.id === taskId ?
                {...task, completed: !task.completed}
                : task
            )
        )
    };

const editTask = (updatedTask) =>{
  setTasks(prevTasks =>
    prevTasks.map(task =>
        task.id === updatedTask.id ?
        updatedTask: task
    )
  )
}



    return {
        state: { tasks, filter },
        actions: {
            addTask,deleteTask,
            toggleTask,
            editTask,
            setFilter: setTaskFilter,
        }
    }
};

const TaskContext = createContext();

// Provider component
export const TaskProvider = ({ children }) => {
    const taskManager = useTaskManager();
    return (
        <TaskContext.Provider value={taskManager}>
            {children}
        </TaskContext.Provider>
    );
};

// Custom hook

export const useTask = () => {
    return useContext(TaskContext);
};