import React from 'react';
import { Link } from 'react-router-dom';
import { useTask } from '../context/taskcontext.jsx';

const TaskList = () => {
    const { state, actions } = useTask();

    const { tasks, filter } = state;

    const handleDelete = (id) => {
        if (window.confirm('Are you sure you want to delete this task')) {
            actions.deleteTask(id);
        }
    }

    return (
        <div>
            <div className='filters'>
                <button className={filter === 'all' ? 'active' : 'inactive'}
                    onClick={() => actions.setFilter('all')}
                >
                    All ({tasks.length})
                </button>
                <button className={filter === 'pending' ? 'active' : 'inactive'}
                    onClick={() => actions.setFilter('pending')}>
                    pending ({tasks.filter(t => !t.completed).length})
                </button>
                <button className={filter === 'completed' ? 'active' : 'inactive'}
                    onClick={() => actions.setFilter('completed')}>
                    Completed ({tasks.filter(t => t.completed).length})
                </button>
            </div>
            <div>
                {
                    tasks.map(task => (
                        <div key={task.id} className={`task-card ${task.completed ? 'completed' : ''}`}>
                            <div className="task-content">
                                <h3>{task.title}</h3>
                                <p>{task.description}</p>
                                <span className={`status ${task.completed ? 'completed' : 'pending'}`}>
                                    {task.completed ? 'Completed' : 'Pending'}
                                </span>
                            </div>
                            <div className='task-actions'>
                                <button className='toggle-btn'
                                onClick={() => actions.toggleTask(task.id)}>
                                    {task.completed ? 'Mark Pending' : 'Mark Complete'}
                                </button>
                                <Link to={`/edit/${task.id}`} className='edit-btn'>Edit</Link>
                                <button className='delete-btn'
                                    onClick={() => handleDelete(task.id)}>Delete</button>

                            </div>
                        </div>
                    )
                    )
                }
            </div>
        </div>
    )




};

export default TaskList;
