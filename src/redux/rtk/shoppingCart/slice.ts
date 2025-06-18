import { createSlice, PayloadAction, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

interface ShoppingCartState {
  loading: boolean;
  error: string | null;
  items: any[];
}

const initialState: ShoppingCartState = {
  loading: false,
  error: null,
  items: [],
};

// 参考官网的例子，这个版本是有返回值的，返回一个Promise自动完成类型处理，要配合在createSlice中通过extraReducers来处理
export const getShoppingCart = createAsyncThunk("shoppingCart/getShoppingCart", async (jwt: string, thunkAPI) => {
  const { data } = await axios.get(`/api/shoppingCart`, {
    headers: { Authorization: `Bearer ${jwt}` },
  });
  return data.shoppingCartItems;
});

export const addShoppingCartItem = createAsyncThunk(
  "shoppingCart/addShoppingCartItem",
  async (params: { touristRouteId: string; jwt: string }, thunkAPI) => {
    const { data } = await axios.post(
      `/api/shoppingCart/items`,
      {
        touristRouteId: params.touristRouteId,
      },
      {
        headers: { Authorization: `Bearer ${params.jwt}` },
      }
    );
    return data.shoppingCartItems;
  }
);
export const checkout = createAsyncThunk("shoppingCart/checkout", async (jwt: string, thunkAPI) => {
  const { data } = await axios.post(`/api/shoppingCart/checkout`, null, {
    headers: { Authorization: `Bearer ${jwt}` },
  });
  return data;
});

export const clearShoppingCartItem = createAsyncThunk(
  "shoppingCart/clearShoppingCartItem",
  async (params: { itemIds: number[]; jwt: string }, thunkAPI) => {
    return await axios.delete(`/api/shoppingCart/items/${params.itemIds.join(",")}`, {
      headers: { Authorization: `Bearer ${params.jwt}` },
    });
  }
);

// slice集成了reducer和action，所以不需要单独写action和reducer，底层是通过immer来自动实现的
export const shoppingCartSlice = createSlice({
  name: "shoppingCart",
  initialState,
  reducers: {},
  extraReducers: {
    // 通过rtk自动映射类型
    [getShoppingCart.pending.type]: (state) => {
      state.loading = true;
    },
    [getShoppingCart.fulfilled.type]: (state, action) => {
      state.loading = false;
      state.items = action.payload;
      state.error = null;
    },
    [getShoppingCart.rejected.type]: (state, action: PayloadAction<string | null>) => {
      state.loading = false;
      state.error = action.payload;
    },
    // 添加购物车
    [addShoppingCartItem.pending.type]: (state) => {
      state.loading = true;
    },
    [addShoppingCartItem.fulfilled.type]: (state, action) => {
      state.loading = false;
      state.items = action.payload;
      state.error = null;
    },
    [addShoppingCartItem.rejected.type]: (state, action: PayloadAction<string | null>) => {
      state.loading = false;
      state.error = action.payload;
    },
    // 清空购物车
    [clearShoppingCartItem.pending.type]: (state) => {
      state.loading = true;
    },
    [clearShoppingCartItem.fulfilled.type]: (state) => {
      state.loading = false;
      state.items = [];
      state.error = null;
    },
    [clearShoppingCartItem.rejected.type]: (state, action: PayloadAction<string | null>) => {
      state.loading = false;
      state.error = action.payload;
    },
    // 结算
    [checkout.pending.type]: (state) => {
      state.loading = true;
    },
    [checkout.fulfilled.type]: (state, action) => {
      state.loading = false;
      state.items = [];
      state.error = null;
    },
    [checkout.rejected.type]: (state, action: PayloadAction<string | null>) => {
      state.loading = false;
      state.error = action.payload;
    },
  },
});
