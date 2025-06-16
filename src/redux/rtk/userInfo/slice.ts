import { createSlice, PayloadAction, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

interface UserInfoState {
  loading: boolean;
  error: string | null;
  token: string | null;
}

const initialState: UserInfoState = {
  loading: false,
  error: null,
  token: null,
};

// 参考官网的例子，这个版本是有返回值的，返回一个Promise自动完成类型处理，要配合在createSlice中通过extraReducers来处理
export const getUserInfo = createAsyncThunk(
  "userInfo/getUserInfo",
  async (
    params: {
      email: string;
      password: string;
    },
    thunkAPI
  ) => {
    const {
      data: { token },
    } = await axios.post(`/auth/login`, {
      email: params.email,
      password: params.password,
    });
    return token;
  }
);

// slice集成了reducer和action，所以不需要单独写action和reducer，底层是通过immer来自动实现的
export const userInfoSlice = createSlice({
  name: "userInfoSlice",
  initialState,
  reducers: {
    logout: (state) => {
      state.token = null;
      state.error = null;
      state.loading = false;
    },
  },
  extraReducers: {
    // 通过rtk自动映射类型
    [getUserInfo.pending.type]: (state) => {
      state.loading = true;
    },
    [getUserInfo.fulfilled.type]: (state, action) => {
      state.loading = false;
      state.token = action.payload;
      state.error = null;
    },
    [getUserInfo.rejected.type]: (state, action: PayloadAction<string | null>) => {
      state.loading = false;
      state.error = action.payload;
    },
  },
});
