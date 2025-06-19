import React, { useEffect } from "react";
import styles from "./App.module.css";
import { BrowserRouter, Navigate, Route, Routes, useLocation } from "react-router-dom";
import {
  HomePage,
  SignInPage,
  RegisterPage,
  DetailPage,
  NotFoundPage,
  SearchPage,
  ShoppingCartPage,
  PlaceOrderPage,
} from "./pages";
import { useSelector, useAppDispatch } from "./redux/hooks";
import { getShoppingCart } from "./redux/rtk/shoppingCart/slice";
// import { Redirect } from "react-router-dom";

// 私有路由？其实就是个权限校验？
const PrivateRoute = ({ children }: { children: React.ReactNode }) => {
  const jwt = useSelector((state) => state.userInfo.token);

  return jwt ? <>{children}</> : <Navigate to="/signin" />;
};
// const PrivateRoute = ({ component, isAuthenticated, ...rest }) => {
//   const routeComponent = (props) => {
//     return isAuthenticated ? React.createElement(component, props) : <Navigate to="/signin" />;
//   };
//   return <Route {...rest} element={routeComponent} />;
// };

export const RequireAuth: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const jwt = useSelector((state) => state.userInfo.token);
  const location = useLocation();

  if (!jwt) {
    // 跳转登录页，并带上返回路径
    return <Navigate to="/signin" state={{ from: location }} replace />;
  }
  return <>{children}</>;
};

function App() {
  const dispatch = useAppDispatch();
  const jwt = useSelector((state) => state.userInfo.token);

  useEffect(() => {
    if (jwt) {
      dispatch(getShoppingCart(jwt) as any);
    }
  }, [dispatch, jwt]);

  return (
    <div className={styles.App}>
      <BrowserRouter>
        {/* Switch切换整个页面，而不是把页面堆叠在一起 */}
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/home" element={<HomePage />} />
          <Route path="/signin" element={<SignInPage />} />
          <Route path="/register" element={<RegisterPage />} />
          <Route path="/detail/:id" element={<DetailPage />} />
          {/* <Route path={"/detail/:id" as const}>{(match) => <DetailPage id={match.params.id} />}</Route> */}
          <Route path="/search/:keyword" element={<SearchPage />} />
          <Route
            path="/shopping-cart"
            element={
              <PrivateRoute>
                <ShoppingCartPage />
              </PrivateRoute>
            }
          />
          <Route
            path="/payment"
            element={
              <PrivateRoute>
                <PlaceOrderPage />
              </PrivateRoute>
            }
          />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;
