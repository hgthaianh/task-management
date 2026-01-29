import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import { addTask, updateTask, deleteTask, fetchTasks } from '../store/tasksSlice';
import { ChevronRight, ChevronDown, Plus, Trash2, CheckCircle, Circle, Edit2, X, Save } from 'lucide-react';

const TaskItem = ({ task, level = 0 }) => {
    const dispatch = useDispatch();
    const [isExpanded, setIsExpanded] = useState(true);
    const [isAddingSubtask, setIsAddingSubtask] = useState(false);
    const [isEditing, setIsEditing] = useState(false);

    const [subtaskTitle, setSubtaskTitle] = useState('');
    const [editTitle, setEditTitle] = useState(task.title);

    const hasSubtasks = task.subtasks && task.subtasks.length > 0;

    const handleToggleStatus = async () => {
        const newStatus = task.status === 'DONE' ? 'TODO' : 'DONE';
        await dispatch(updateTask({ id: task.id, updates: { status: newStatus } }));
        dispatch(fetchTasks());
    };

    const handleAddSubtask = async (e) => {
        e.preventDefault();
        if (!subtaskTitle.trim()) return;
        await dispatch(addTask({ title: subtaskTitle, parent_id: task.id }));
        setSubtaskTitle('');
        setIsAddingSubtask(false);
        setIsExpanded(true);
        dispatch(fetchTasks());
    };

    const handleEdit = async (e) => {
        e.preventDefault();
        if (!editTitle.trim()) return;
        await dispatch(updateTask({ id: task.id, updates: { title: editTitle } }));
        setIsEditing(false);
        dispatch(fetchTasks());
    }

    const handleDelete = async () => {
        if (confirm('Are you sure you want to delete this task?')) {
            await dispatch(deleteTask(task.id));
            dispatch(fetchTasks());
        }
    };

    return (
        <div className={`transition-all duration-300 ease-in-out ${level > 0 ? 'mt-3 pl-6 border-l-2 border-indigo-100' : ''}`}>

            <div className={`
             group flex items-center gap-3 p-4 rounded-xl transition-all duration-200
             ${task.status === 'DONE' ? 'bg-slate-50 border border-slate-100 opacity-75' : 'bg-white border border-slate-200 shadow-sm hover:shadow-md hover:border-indigo-200'}
        `}>

                <button
                    onClick={() => setIsExpanded(!isExpanded)}
                    className={`
              p-1 rounded-full text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 transition-colors
              ${!hasSubtasks ? 'opacity-0 pointer-events-none' : ''}
            `}
                >
                    {isExpanded ? <ChevronDown size={18} /> : <ChevronRight size={18} />}
                </button>

                <button onClick={handleToggleStatus} className="transition-transform active:scale-90">
                    {task.status === 'DONE' ? (
                        <CheckCircle size={22} className="text-emerald-500 fill-emerald-50" />
                    ) : (
                        <div className="w-[22px] h-[22px] rounded-full border-2 border-slate-300 group-hover:border-indigo-500 transition-colors"></div>
                    )}
                </button>

                <div className="flex-1 min-w-0">
                    {isEditing ? (
                        <form onSubmit={handleEdit} className="flex gap-2 items-center">
                            <input
                                type="text"
                                value={editTitle}
                                onChange={(e) => setEditTitle(e.target.value)}
                                className="flex-1 bg-slate-50 border border-indigo-300 rounded-lg px-3 py-1.5 text-sm text-slate-800 focus:ring-2 focus:ring-indigo-100 focus:border-indigo-500 outline-none transition-all"
                                autoFocus
                            />
                            <button type="submit" className="p-1.5 bg-emerald-50 text-emerald-600 rounded-md hover:bg-emerald-100 transition"><Save size={16} /></button>
                            <button type="button" onClick={() => setIsEditing(false)} className="p-1.5 bg-red-50 text-red-500 rounded-md hover:bg-red-100 transition"><X size={16} /></button>
                        </form>
                    ) : (
                        <span className={`text-base truncate block
                    ${task.status === 'DONE' ? 'line-through text-slate-400' : 'text-slate-700 font-medium'}
                  `}>
                            {task.title}
                        </span>
                    )}
                </div>

                <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                    <button onClick={() => setIsEditing(true)} className="p-2 text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 rounded-lg transition-colors" title="Edit">
                        <Edit2 size={16} />
                    </button>
                    <button onClick={() => setIsAddingSubtask(!isAddingSubtask)} className="p-2 text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 rounded-lg transition-colors" title="Add Subtask">
                        <Plus size={16} />
                    </button>
                    <button onClick={handleDelete} className="p-2 text-slate-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors" title="Delete">
                        <Trash2 size={16} />
                    </button>
                </div>
            </div>

            <div className={`overflow-hidden transition-all duration-300 ease-in-out ${isAddingSubtask ? 'max-h-24 opacity-100 mt-2' : 'max-h-0 opacity-0'}`}>
                <form onSubmit={handleAddSubtask} className="pl-12 pr-4 flex gap-2">
                    <input
                        type="text"
                        placeholder="What are the steps?"
                        value={subtaskTitle}
                        onChange={(e) => setSubtaskTitle(e.target.value)}
                        className="flex-1 bg-slate-50 border border-slate-200 rounded-lg px-4 py-2 text-sm focus:bg-white focus:ring-2 focus:ring-indigo-100 focus:border-indigo-400 outline-none transition-all"
                        autoFocus
                    />
                    <button type="submit" className="bg-slate-900 text-white px-4 py-2 rounded-lg text-xs font-semibold hover:bg-indigo-600 transition-colors">Add</button>
                    <button type="button" onClick={() => setIsAddingSubtask(false)} className="text-slate-500 px-3 py-2 rounded-lg text-xs hover:bg-slate-100 transition-colors">Cancel</button>
                </form>
            </div>

            {hasSubtasks && (
                <div className={`overflow-hidden transition-all duration-500 ease-in-out ${isExpanded ? 'max-h-[10000px] opacity-100' : 'max-h-0 opacity-0'}`}>
                    {task.subtasks.map(sub => (
                        <TaskItem key={sub.id} task={sub} level={level + 1} />
                    ))}
                </div>
            )}
        </div>
    );
};

export default TaskItem;
