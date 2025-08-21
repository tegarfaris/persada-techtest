import { createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

export const REQUEST_GET_NEWS = createAsyncThunk(
  "get/news",
  async (_, { rejectWithValue }) => {
    try {
      const response = await axios.get(
        "https://api-berita-indonesia.vercel.app"
      );
      return response.data;
    } catch (err) {
      return rejectWithValue("err");
    }
  }
);
