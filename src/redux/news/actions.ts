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

export const REQUEST_GET_DETAIL_BY_PATH = createAsyncThunk(
  "get/detail-by-path",
  async (path: string, { rejectWithValue }) => {
    try {
      const response = await axios.get(
        `https://api-berita-indonesia.vercel.app${path}`
      );
      return response.data;
    } catch (err) {
      return rejectWithValue(err);
    }
  }
);
