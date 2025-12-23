import {
  createSlice,
  createAsyncThunk,
  nanoid
} from "@reduxjs/toolkit";
import {
  fetchTasksApi,
  addTaskApi,
  updateTaskApi,
  deleteTaskApi
} from "../api/mockTaskApi";

/**
 * Thunks for API operations
 */
export const fetchTasks = createAsyncThunk("tasks/fetchTasks", async () => {
  const data = await fetchTasksApi();
  return data;
});

export const addTask = createAsyncThunk("tasks/addTask", async (title) => {
  const data = await addTaskApi({
    title,
    status: "Pending"
  });
  return data;
});

export const updateTask = createAsyncThunk(
  "tasks/updateTask",
  async ({ id, updates }) => {
    const data = await updateTaskApi(id, updates);
    return data;
  }
);

export const deleteTask = createAsyncThunk("tasks/deleteTask", async (id) => {
  await deleteTaskApi(id);
  return id;
});

const initialState = {
  items: [],
  status: "idle", // 'idle' | 'loading' | 'succeeded' | 'failed'
  error: null,
  filter: "All", // All | Completed | Pending
  search: ""
};

const tasksSlice = createSlice({
  name: "tasks",
  initialState,
  reducers: {
    setFilter(state, action) {
      state.filter = action.payload;
    },
    setSearch(state, action) {
      state.search = action.payload;
    },
    // For optimistic editing without API (not used; we rely on updateTask thunk)
    toggleStatusLocally(state, action) {
      const task = state.items.find((t) => t.id === action.payload);
      if (task) {
        task.status = task.status === "Completed" ? "Pending" : "Completed";
      }
    }
  },
  extraReducers: (builder) => {
    builder
      // fetchTasks
      .addCase(fetchTasks.pending, (state) => {
        state.status = "loading";
        state.error = null;
      })
      .addCase(fetchTasks.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.items = action.payload;
      })
      .addCase(fetchTasks.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.error.message;
      })
      // addTask
      .addCase(addTask.pending, (state) => {
        state.status = "loading";
      })
      .addCase(addTask.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.items.unshift(action.payload);
      })
      .addCase(addTask.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.error.message;
      })
      // updateTask
      .addCase(updateTask.fulfilled, (state, action) => {
        state.status = "succeeded";
        const updated = action.payload;
        const index = state.items.findIndex((t) => t.id === updated.id);
        if (index !== -1) {
          state.items[index] = updated;
        }
      })
      // deleteTask
      .addCase(deleteTask.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.items = state.items.filter((t) => t.id !== action.payload);
      });
  }
});

export const { setFilter, setSearch } = tasksSlice.actions;

// Selector for visible tasks (filter + search)
export const selectVisibleTasks = (state) => {
  const { items, filter, search } = state.tasks;
  const query = search.trim().toLowerCase();

  return items.filter((task) => {
    const matchesFilter =
      filter === "All" ? true : task.status === filter;

    const matchesSearch = query
      ? task.title.toLowerCase().includes(query)
      : true;

    return matchesFilter && matchesSearch;
  });
};

export default tasksSlice.reducer;