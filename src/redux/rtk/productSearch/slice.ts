import { createSlice, PayloadAction, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

interface ProductSearchState {
  loading: boolean;
  error: string | null;
  data: any;
  pagination: any;
}

const initialState: ProductSearchState = {
  loading: false,
  error: null,
  data: null,
  pagination: null,
};

// 参考官网的例子，这个版本是有返回值的，返回一个Promise自动完成类型处理，要配合在createSlice中通过extraReducers来处理
export const getProductSearch = createAsyncThunk(
  "productSearch/getProductSearch",
  async (
    paramaters: {
      keyword: string;
      pageSize: number | string;
      nextPage: number | string;
    },
    thunkAPI
  ) => {
    const { keyword, pageSize, nextPage } = paramaters;
    let url = `/api/touristRoutes?pageSize=${pageSize}&pageNumber=${nextPage}`;
    if (keyword) {
      url += `&keyword=${keyword}`;
    }
    const response = await axios.get(url);
    if (response.status !== 200) {
      throw new Error("Failed to fetch");
    }
    return { data: response.data, pagination: JSON.parse(response.headers["x-pagination"]) };
  }
);

// slice集成了reducer和action，所以不需要单独写action和reducer，底层是通过immer来自动实现的
export const productSearchSlice = createSlice({
  name: "productSearch",
  initialState,
  reducers: {},
  extraReducers: {
    // 通过rtk自动映射类型
    [getProductSearch.pending.type]: (state) => {
      state.loading = true;
    },
    [getProductSearch.fulfilled.type]: (state, action) => {
      state.loading = false;
      state.data = action.payload.data;
      state.pagination = action.payload.pagination;
      state.error = null;
    },
    [getProductSearch.rejected.type]: (state, action: PayloadAction<string | null>) => {
      state.loading = false;
      state.error = action.payload;
    },
  },
});
