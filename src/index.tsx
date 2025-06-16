import React from "react";
import ReactDOM from "react-dom/client";
import "./index.css";
import App from "./App";
// import "@ant-design/v5-patch-for-react-19"; // 修复 antd 5.0.0 版本在 react 19 下的样式问题
import "antd/dist/antd.min.css";
import "./i18n/config"; // 国际化配置，直接引入即可自动完成初始化注入
import { Provider } from "react-redux";
// import store from "./redux/store";
// 引入持久化存储
import rootStore from "./redux/store";

import axios from "axios";
import { PersistGate } from "redux-persist/integration/react";

axios.defaults.baseURL = "http://82.157.43.234:8080";
axios.defaults.headers["x-icode"] = "7B97B7D54876B967";

const root = ReactDOM.createRoot(document.getElementById("root") as HTMLElement);
root.render(
  <React.StrictMode>
    <Provider store={rootStore.store}>
      <PersistGate loading={null} persistor={rootStore.persistor}>
        <App />
      </PersistGate>
    </Provider>
  </React.StrictMode>
);
