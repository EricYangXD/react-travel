import React from "react";
import { PaymentForm, PaymentForm2, CheckOutCard } from "../../components";
import { MainLayout } from "../../layouts/mainLayout";
import { Row, Col } from "antd";
import { useSelector, useAppDispatch } from "../../redux/hooks";
import { placeOrder } from "../../redux/rtk/order/slice";

export const PlaceOrderPage: React.FC = (props) => {
  const jwt = useSelector((s) => s.userInfo.token) || "";
  const loading = useSelector((s) => s.order.loading);
  const order = useSelector((s) => s.order.currentOrder);
  const dispatch = useAppDispatch();

  return (
    <MainLayout>
      <Row>
        <Col span={10}>
          <PaymentForm2 />
        </Col>
        <Col span={14}>
          <CheckOutCard
            loading={loading}
            order={order}
            onCheckout={() => dispatch(placeOrder({ jwt, orderId: order.id }) as any)}
          />
        </Col>
      </Row>
    </MainLayout>
  );
};
