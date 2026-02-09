import { createSlice } from "@reduxjs/toolkit";
import { loadTodos, saveTodos } from "../../utils/todoStorage";

const initialState = {
  list: loadTodos(),
};

const todoSlice = createSlice({
  name: "todo",
  initialState,
  reducers: {
    addTodo: (state, action) => {
      state.list.push({
        id: Date.now(),
        text: action.payload,
      });

      saveTodos(state.list);
    },

    deleteTodo: (state, action) => {
      state.list = state.list.filter(
        (todo) => todo.id !== action.payload
      );

      saveTodos(state.list);
    },
  },
});

export const { addTodo, deleteTodo } = todoSlice.actions;
export default todoSlice.reducer;
