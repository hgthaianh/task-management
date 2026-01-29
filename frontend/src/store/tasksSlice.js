import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import api from '../api';

export const fetchTasks = createAsyncThunk('tasks/fetchTasks', async () => {
    const response = await api.get('/');
    return response.data;
});

export const addTask = createAsyncThunk('tasks/addTask', async (taskData) => {
    const response = await api.post('/', taskData);
    return response.data;
});

export const updateTask = createAsyncThunk('tasks/updateTask', async ({ id, updates }) => {
    const response = await api.patch(`/${id}`, updates);
    return response.data;
});

export const deleteTask = createAsyncThunk('tasks/deleteTask', async (id) => {
    await api.delete(`/${id}`);
    return id;
});

const tasksSlice = createSlice({
    name: 'tasks',
    initialState: {
        items: [],
        status: 'idle',
        error: null,
    },
    reducers: {},
    extraReducers: (builder) => {
        builder
            .addCase(fetchTasks.pending, (state) => {
                state.status = 'loading';
            })
            .addCase(fetchTasks.fulfilled, (state, action) => {
                state.status = 'succeeded';
                state.items = action.payload;
            })
            .addCase(fetchTasks.rejected, (state, action) => {
                state.status = 'failed';
                state.error = action.error.message;
            })
            // For mutations, we trigger a refetch in the component or handle optimism here.
            // Since fetching returns the whole tree, simpler to just re-fetch in the UI after mutation success,
            // OR we can try to update the tree. Updating recursive tree in reducer is complex.
            // Let's rely on re-fetching for now, or just handle root insertions.
            .addCase(addTask.fulfilled, (state, action) => {
                // If it's a root task, we can append it.
                // If it's a subtask, we need to find parent.
                // For simplicity, we will dispatch fetchTasks after mutation in the component, 
                // but can also do it via thunk chaining if we move logic there.
                // We'll leave state as is and let the component trigger reload or use `dispatch(fetchTasks())`
                // We'll leave state as is and let the component trigger reload

            });
    },
});

export default tasksSlice.reducer;
