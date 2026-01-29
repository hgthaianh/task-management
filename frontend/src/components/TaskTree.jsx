import React, { useEffect, useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { fetchTasks, addTask } from '../store/tasksSlice';
import TaskItem from './TaskItem';
import { Plus } from 'lucide-react';

const TaskTree = () => {
    const dispatch = useDispatch();
    const { items, status, error } = useSelector((state) => state.tasks);
    const [newTaskTitle, setNewTaskTitle] = useState('');

    useEffect(() => {
        if (status === 'idle') {
            dispatch(fetchTasks());
        }
    }, [status, dispatch]);

    const handleAddRootTask = async (e) => {
        e.preventDefault();
        if (!newTaskTitle.trim()) return;
        await dispatch(addTask({ title: newTaskTitle }));
        setNewTaskTitle('');
        dispatch(fetchTasks());
    };

    return (
        <div className="max-w-4xl mx-auto px-4 py-8">
            <div className="text-center mb-10">
                <h1 className="text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-violet-600 mb-2">
                    Task Dashboard
                </h1>
                <p className="text-slate-500">Manage your projects with ease</p>
            </div>

            <form onSubmit={handleAddRootTask} className="mb-10 relative group z-10">
                <div className="absolute inset-0 bg-gradient-to-r from-indigo-500 to-violet-500 rounded-xl blur opacity-25 group-hover:opacity-40 transition duration-1000"></div>
                <div className="relative flex bg-white rounded-xl p-2 shadow-xl ring-1 ring-black/5">
                    <input
                        type="text"
                        placeholder="What needs to be done?"
                        value={newTaskTitle}
                        onChange={(e) => setNewTaskTitle(e.target.value)}
                        className="flex-1 p-3 bg-transparent border-none outline-none text-lg text-slate-700 placeholder-slate-400 focus:ring-0"
                    />
                    <button
                        type="submit"
                        className="bg-indigo-600 text-white px-6 py-2 rounded-lg hover:bg-indigo-700 flex items-center gap-2 font-medium transition-all shadow-lg shadow-indigo-200 hover:shadow-indigo-300 active:scale-95"
                    >
                        <Plus size={20} /> New Task
                    </button>
                </div>
            </form>

            {status === 'loading' && (
                <div className="flex justify-center p-8">
                    <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-indigo-600"></div>
                </div>
            )}

            {status === 'failed' && (
                <div className="bg-red-50 text-red-600 p-4 rounded-lg text-center border border-red-100 shadow-sm">
                    Error: {error}
                </div>
            )}

            <div className="space-y-4">
                {items.length === 0 && status === 'succeeded' ? (
                    <div className="text-center py-20 bg-white/50 backdrop-blur-sm rounded-2xl border border-dashed border-slate-300">
                        <p className="text-slate-400 text-lg">No tasks found. Start by creating one!</p>
                    </div>
                ) : (
                    items.map(task => (
                        <TaskItem key={task.id} task={task} level={0} />
                    ))
                )}
            </div>
        </div>
    );
};

export default TaskTree;
