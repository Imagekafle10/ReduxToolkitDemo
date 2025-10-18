import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

// Async thunk to fetch users
export const fetchUser = createAsyncThunk(
  "users/fetchUser",
  async (_, { rejectWithValue }) => {
    try {
      const response = await axios.get(
        "https://jsonplaceholder.typicode.com/users"
      ); // your API endpoint
      return response.data;
    } catch (err) {
      return rejectWithValue(err.response?.data || "Error fetching users");
    }
  }
);
