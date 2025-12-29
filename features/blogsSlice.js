import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { fetchData } from "@/api/apiInstance";
import { userApis } from "@/api/userEndpoints";

const initialState = {
  blogs: [],
  blogsLoading: false,
  blogsError: null,
};

export const handleFetchBlogs = createAsyncThunk(
  "blogsSlice/handleFetchBlogs",
  async () => {
    const response = await fetchData({ url: userApis.routes.fetchBlogs });
    return response;
  }
);

export const blogsSlice = createSlice({
  name: "blogsSlice",
  initialState,
  extraReducers: (builder) => {
    builder
      .addCase(handleFetchBlogs.pending, (state, action) => {
        (state.blogsLoading = true), (state.blogsError = null);
      })
      .addCase(handleFetchBlogs.fulfilled, (state, action) => {
        (state.blogs = action.payload), (state.blogsLoading = false);
      })
      .addCase(handleFetchBlogs.rejected, (state, action) => {
        (state.blogsError = action.payload), (state.blogsLoading = false);
      });
  },
});

export default blogsSlice.reducer;
