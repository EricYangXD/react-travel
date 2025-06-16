import { LanguageActionTypes } from "./reducers/language/languageActions";
import { createStore, applyMiddleware } from "redux"; // combineReducers
import thunk from "redux-thunk";
import { combineReducers, configureStore } from "@reduxjs/toolkit"; // 这里的combineReducers完全兼容redux

import { languageReducer, LanguageState, recommendReducer } from "./reducers";
import { actionLog } from "./middleware/actionLog";
import { changeLanguage } from "./middleware/changeLanguage";

import { productDetailSlice } from "./rtk/productDetail/slice";
import { productSearchSlice } from "./rtk/productSearch/slice";
import { userInfoSlice } from "./rtk/userInfo/slice";

// 混合的写法：既有常规的reducer，也有rtk的reducer
const rootReducer = combineReducers({
  language: languageReducer,
  recommend: recommendReducer,
  productDetail: productDetailSlice.reducer,
  productSearch: productSearchSlice.reducer,
  userInfo: userInfoSlice.reducer,
});

const store = configureStore({
  reducer: rootReducer,
  middleware: (getDefaultMiddleware) => getDefaultMiddleware().concat(actionLog, changeLanguage),
  devTools: true,
});

// const store = createStore(rootReducer, applyMiddleware(thunk, actionLog, changeLanguage));
// const store = createStore<LanguageState, LanguageActionTypes>(rootReducer);

// 适配类型
export type RootState = ReturnType<typeof store.getState>;

export type AppDispatch = typeof store.dispatch;

export default store;
