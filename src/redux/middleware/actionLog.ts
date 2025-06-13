import { Middleware } from "redux";

export const actionLog: Middleware = (store) => (next) => (action) => {
  console.log("actionLog before state", store.getState());
  console.log("actionLog action", action);
  next(action);
  console.log("actionLog after state", store.getState());
};
