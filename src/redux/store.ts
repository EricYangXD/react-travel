import { LanguageActionTypes } from "./reducers/language/languageActions";
import { createStore, applyMiddleware } from "redux"; // combineReducers
import thunk from "redux-thunk";
import { combineReducers, configureStore } from "@reduxjs/toolkit"; // 这里的combineReducers完全兼容redux
// 添加持久化
import { persistStore, persistReducer } from "redux-persist";
import storage from "redux-persist/lib/storage"; // defaults to localStorage for web

import { languageReducer, LanguageState, recommendReducer } from "./reducers";
import { actionLog } from "./middleware/actionLog";
import { changeLanguage } from "./middleware/changeLanguage";

import { productDetailSlice } from "./rtk/productDetail/slice";
import { productSearchSlice } from "./rtk/productSearch/slice";
import { userInfoSlice } from "./rtk/userInfo/slice";
import { shoppingCartSlice } from "./rtk/shoppingCart/slice";
import { orderSlice } from "./rtk/order/slice";

// 混合的写法：既有常规的reducer，也有rtk的reducer
const rootReducer = combineReducers({
  language: languageReducer,
  recommend: recommendReducer,
  productDetail: productDetailSlice.reducer,
  productSearch: productSearchSlice.reducer,
  userInfo: userInfoSlice.reducer,
  shoppingCart: shoppingCartSlice.reducer,
  order: orderSlice.reducer,
});

const persistConfig = {
  key: "root",
  storage,
  whitelist: ["language", "userInfo"], // 只持久化language
};

const persistedReducer = persistReducer(persistConfig, rootReducer);

const store = configureStore({
  reducer: persistedReducer, // rootReducer,
  middleware: (getDefaultMiddleware) => [...getDefaultMiddleware(), actionLog, changeLanguage],
  // middleware: (getDefaultMiddleware) => getDefaultMiddleware().concat(actionLog, changeLanguage),
  devTools: true,
});

export const persistor = persistStore(store);

// const store = createStore(rootReducer, applyMiddleware(thunk, actionLog, changeLanguage));
// const store = createStore<LanguageState, LanguageActionTypes>(rootReducer);

// 适配类型
export type RootState = ReturnType<typeof store.getState>;

export type AppDispatch = typeof store.dispatch;

const newStore = {
  store,
  persistor,
};

export default newStore;
