import React from "react";
import styles from "./ShoppingCart.module.css";
import { MainLayout } from "../../layouts/mainLayout";
import { Row, Col, Affix } from "antd";
import { ProductList, PaymentCard } from "../../components";
import { useSelector, useAppDispatch } from "../../redux/hooks";
import { clearShoppingCartItem, checkout } from "../../redux/rtk/shoppingCart/slice";
import { useNavigate } from "react-router-dom";

export const ShoppingCartPage: React.FC = (props) => {
  const shoppingCartLoading = useSelector((s) => s.shoppingCart.loading);
  const shoppingCartItems = useSelector((s) => s.shoppingCart.items);
  const jwt = useSelector((s) => s.userInfo.token);
  const dispatch = useAppDispatch();
  const navigate = useNavigate();

  const clearShoppingCart = () => {
    if (jwt) {
      dispatch(clearShoppingCartItem({ jwt, itemIds: shoppingCartItems.map((s) => s.id) }) as any);
    }
  };

  const goToPayment = () => {
    if (!jwt) {
      navigate("/login");
      return;
    }
    if (shoppingCartItems.length === 0) {
      return;
    }
    dispatch(checkout(jwt) as any);
    console.log("TODO");
    navigate("/payment");
  };

  return (
    <MainLayout>
      <Row>
        {/* 购物车清单 */}
        <Col span={16}>
          <div className={styles["product-list-container"]}>
            <ProductList data={shoppingCartItems.map((s) => s.touristRoute)} />
          </div>
        </Col>
        {/* 支付卡组件 */}
        <Col span={8}>
          <Affix>
            <div className={styles["payment-card-container"]}>
              <PaymentCard
                loading={shoppingCartLoading}
                onShoppingCartClear={clearShoppingCart}
                originalPrice={shoppingCartItems.map((s) => s.originalPrice).reduce((acc, cur) => acc + cur, 0)}
                price={shoppingCartItems
                  .map((s) => s.originalPrice * (s.discountPresent || 1))
                  .reduce((acc, cur) => acc + cur, 0)}
                onCheckout={goToPayment}
              />
            </div>
          </Affix>
        </Col>
      </Row>
    </MainLayout>
  );
};
