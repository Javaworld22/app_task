import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useTask } from '../context/taskcontext.jsx';
import { useEffect, useState } from 'react';


const AddTask = () => {

  const [title,  setTitle] = useState('')
  const {actions, state} = useTask();
  const [description, setDescription] = useState('')
  const navigate = useNavigate();

    const handleSubmit =(e) =>{
        e.preventDefault();

        if(!title.trim()){
            alert('Title is required')
        }

        actions.addTask({
        title: title.trim(),
        description: description.trim()
        })
        setTitle('');
        setDescription('');
        navigate('/');
    }


    return (
        <div className='form-container'>
            <h2>Add New Task</h2>
            <form className ='task-form'
             onSubmit={handleSubmit}>
                <div className='form-group'>
                    <label>Title</label>
                    <input
                    placeholder='Enter Task Title'
                    type='text'
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    id='title'
                    />
                </div>
                <div className='form-group'>
                    <label>Description</label>
                    <textarea
                    id='description'
                    onChange={(e) => setDescription(e.target.value)}
                    value={description}
                    placeholder='Enter task decsription'
                    rows='4'
                    />
                </div>
                <div className='form-actions'>
                    <button className='cancel-btn'>Cancel</button>
                    <button className='submit-btn' type='submit'>Add Task</button>
                </div>
            </form>
        </div>
    )

}

export default AddTask;