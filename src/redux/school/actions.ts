import { createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

export const REQUEST_GET_SCHOOL = createAsyncThunk(
  "get/school-list",
  async (_, { rejectWithValue }) => {
    try {
      const response = await axios.get(
        "https://api-sekolah-indonesia.vercel.app/sekolah"
      );
      return response.data;
    } catch (err) {
      return rejectWithValue(err);
    }
  }
);
