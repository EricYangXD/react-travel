import { createSlice, PayloadAction, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";
import { get } from "http";

interface ProductDetailState {
  loading: boolean;
  error: string | null;
  data: any;
}

const initialState: ProductDetailState = {
  loading: false,
  error: null,
  data: null,
};

// rtk异步请求
// 这个版本是没有返回值的
// export const getProductDetail0 = createAsyncThunk("productDetail/getProductDetail", async (id: string, thunkAPI) => {
//   thunkAPI.dispatch(productDetailSlice.actions.fetchStart());
//   try {
//     const { data } = await axios.get(`/api/touristRoutes/${id}`);
//     thunkAPI.dispatch(productDetailSlice.actions.fetchSuccess(data));
//   } catch (error) {
//     thunkAPI.dispatch(productDetailSlice.actions.fetchFailure(error instanceof Error ? error.message : "error"));
//   }
// });

// 参考官网的例子，这个版本是有返回值的，返回一个Promise自动完成类型处理，要配合在createSlice中通过extraReducers来处理
export const getProductDetail = createAsyncThunk("productDetail/getProductDetail", async (id: string, thunkAPI) => {
  const { data } = await axios.get(`/api/touristRoutes/${id}`);
  return data;
});

// slice集成了reducer和action，所以不需要单独写action和reducer，底层是通过immer来自动实现的
export const productDetailSlice = createSlice({
  name: "productDetail",
  initialState,
  reducers: {
    // fetchStart: (state) => {
    //   state.loading = true;
    // },
    // fetchSuccess: (state, action) => {
    //   state.loading = false;
    //   state.data = action.payload;
    //   state.error = null;
    // },
    // fetchFailure: (state, action: PayloadAction<string | null>) => {
    //   state.loading = false;
    //   state.error = action.payload;
    // },
  },
  extraReducers: {
    // 通过rtk自动映射类型
    [getProductDetail.pending.type]: (state) => {
      state.loading = true;
    },
    [getProductDetail.fulfilled.type]: (state, action) => {
      state.loading = false;
      state.data = action.payload;
      state.error = null;
    },
    [getProductDetail.rejected.type]: (state, action: PayloadAction<string | null>) => {
      state.loading = false;
      state.error = action.payload;
    },
  },
});
