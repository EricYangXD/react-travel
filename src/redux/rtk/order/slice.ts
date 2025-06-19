import { createSlice, PayloadAction, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";
import { checkout } from "../shoppingCart/slice";

interface OrderState {
  loading: boolean;
  error: string | null;
  currentOrder: any;
}

const initialState: ProducOrderStatetDetailState = {
  loading: false,
  error: null,
  currentOrder: null,
};

// 参考官网的例子，这个版本是有返回值的，返回一个Promise自动完成类型处理，要配合在createSlice中通过extraReducers来处理
export const placeOrder = createAsyncThunk(
  "order/placeOrder",
  async (params: { orderId: string; jwt: string }, thunkAPI) => {
    const { data } = await axios.post(`/api/orders/${params.orderId}/placeOrder`, null, {
      headers: {
        Authorization: `Bearer ${params.jwt}`,
      },
    });
    return data;
  }
);

// slice集成了reducer和action，所以不需要单独写action和reducer，底层是通过immer来自动实现的
export const orderSlice = createSlice({
  name: "order",
  initialState,
  reducers: {},
  extraReducers: {
    // 通过rtk自动映射类型
    [placeOrder.pending.type]: (state) => {
      state.loading = true;
    },
    [placeOrder.fulfilled.type]: (state, action) => {
      state.loading = false;
      // checkout的时候保存一下订单信息
      state.currentOrder = action.payload;
      state.error = null;
    },
    [placeOrder.rejected.type]: (state, action: PayloadAction<string | null>) => {
      state.loading = false;
      state.error = action.payload;
    },
    [checkout.pending.type]: (state) => {
      state.loading = true;
    },
    [checkout.fulfilled.type]: (state, action) => {
      state.loading = false;
      state.currentOrder = action.payload;
      state.error = null;
    },
    [checkout.rejected.type]: (state, action: PayloadAction<string | null>) => {
      state.loading = false;
      state.error = action.payload;
    },
  },
});
