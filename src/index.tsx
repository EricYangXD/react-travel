import React from "react";
import ReactDOM from "react-dom/client";
import "./index.css";
import App from "./App";
// import "@ant-design/v5-patch-for-react-19"; // 修复 antd 5.0.0 版本在 react 19 下的样式问题
import "antd/dist/antd.min.css";
import "./i18n/config";

const root = ReactDOM.createRoot(document.getElementById("root") as HTMLElement);
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
