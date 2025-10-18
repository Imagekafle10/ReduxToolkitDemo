import { createSlice } from "@reduxjs/toolkit";
import { fetchUser } from "../../api/fetchUser.api";


const userSlice = createSlice({
  name: "users",
  initialState: {
    loading: false,
    data: [],
    datas: [],
    error: null,
  },
  reducers: {
    addUser: (state, action) => {
      state.data.push(action.payload);
      // console.log(action.payload);
      
    },
    deleteUser: (state, action) => {
      state.data = state.data.filter((_,id)=> action.payload != id);
    },
    clearAll: (state) => {
      state.data = [];
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchUser.pending, (state) => {
        state.loading = true;
        state.datas = [];
        state.error = null;
      })
      .addCase(fetchUser.fulfilled, (state, action) => {
        state.loading = false;
        state.datas = action.payload;
        state.error = null;
      })
      .addCase(fetchUser.rejected, (state, action) => {
        state.loading = false;
        state.datas = [];
        state.error = action.payload || "Failed to fetch users";
      });
  },
});

export const { addUser, deleteUser, clearAll } = userSlice.actions;
export default userSlice.reducer;
