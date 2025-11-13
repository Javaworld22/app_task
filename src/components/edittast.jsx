import React, { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { useTask } from '../context/taskcontext.jsx';


const EditTask = () => {

    const {state, actions} = useTask()
    const navigate = useNavigate()
    const {id} = useParams()

const [title,setTitle] = useState('')
const [description, setDescription] = useState('')
const [completed, setCompleted] = useState(false)

useEffect (() => {
    const task = state.tasks.find(
        (t) => t.id === parseInt(id) );
        if(task){
            setTitle(task.title);
            setDescription(task.description)
            setCompleted(task.completed)
        }else{
            navigate('/')
        }
}, [id, state.tasks, navigate]);


    const handleSubmit = (e) =>{
        e.preventDefault();

        if(!title.trim()){
             alert('Title is required')
             return;
        }
             actions.editTask({
                id: parseInt(id),
                title: title.trim(),
                description: description.trim(),
                completed
             })
        navigate('/')
    }


    return (
        <div  className='form-container'>
           <h2>Edit Task</h2>
           <form className ='task-form'
           onSubmit={handleSubmit}>
            <div className='form-group'>
                <label>Title</label>
                <input
                type="text"
                value={title}
                id="title"
                onChange={(e) => setTitle(e.target.value)}
                placeholder='Enter task title'
                required
                />
            </div>
            <div className='form-group'>
                <label>Description</label>
                <textarea
                id='description'
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder='Enter task decription'
                rows='4'
                />
            </div>
            <div className='form-group checkbox-group'>
                <label>Mark as Completed
                    <input
                    type='checkbox'
                    checked={completed}
                    onChange={(e) => setCompleted(e.target.checked)}
                    />
                </label>
            </div>
            <div className='form-actions'>
                <button className='cancel-btn'
onClick={() => navigate('/')}
                >
                    Cancel
                </button>
                <button className='submit-btn'
               type='submit'
                >
                    Update Task
                </button>
            </div>
           </form>
        </div>

    )

}

export default EditTask
