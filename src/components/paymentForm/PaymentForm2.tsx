import React, { useState } from "react";
import Cards, { Focused } from "react-credit-cards-2";
import "react-credit-cards-2/dist/es/styles-compiled.css";
import styles from "./PaymentForm.module.css";
import { Form, Input } from "antd";
import type { FormProps } from "antd";

type FieldType = {
  number: string;
  expiry: string;
  cvc: string;
  name: string;
};

export const PaymentForm2: React.FC = () => {
  const [state, setState] = useState({
    number: "",
    expiry: "",
    cvc: "",
    name: "",
    focus: "number" as Focused,
  });

  const onFinish: FormProps<FieldType>["onFinish"] = (values) => {
    console.log("Success:", values);
  };

  const onFinishFailed: FormProps<FieldType>["onFinishFailed"] = (errorInfo) => {
    console.log("Failed:", errorInfo);
  };

  const handleInputChange = (evt) => {
    const { name, value } = evt.target;
    setState((prev) => ({ ...prev, [name]: value }));
  };

  const handleInputFocus = (evt) => {
    setState((prev) => ({ ...prev, focus: evt.target.name }));
  };

  return (
    <div className={styles["payment-form-container"]}>
      <Cards number={state.number} expiry={state.expiry} cvc={state.cvc} name={state.name} focused={state.focus} />
      <Form
        className={styles["payment-form"]}
        name="basic"
        initialValues={{ remember: true }}
        onFinish={onFinish}
        onFinishFailed={onFinishFailed}
        autoComplete="off">
        <Form.Item<FieldType>
          style={{ margin: "0 0 10px 0" }}
          name="number"
          rules={[{ required: true, message: "Please input your credit card number!" }]}>
          <Input
            type="text"
            name="number"
            placeholder="Card Number"
            value={state.number.trim()}
            onChange={handleInputChange}
            onFocus={handleInputFocus}
          />
        </Form.Item>
        <Form.Item<FieldType>
          style={{ margin: "0 0 10px 0" }}
          name="name"
          rules={[{ required: true, message: "Please input your credit card user name!" }]}>
          <Input
            type="text"
            name="name"
            placeholder="Name"
            value={state.name.trim()}
            onChange={handleInputChange}
            onFocus={handleInputFocus}
          />
        </Form.Item>
        <Form.Item<FieldType>
          style={{ margin: "0 0 10px 0" }}
          name="expiry"
          rules={[{ required: true, message: "Please input your credit card expire date!" }]}>
          <Input
            type="text"
            name="expiry"
            placeholder="Valid Thru"
            value={state.expiry.trim()}
            maxLength={5}
            minLength={5}
            onFocus={handleInputFocus}
          />
        </Form.Item>
        <Form.Item<FieldType>
          style={{ margin: 0 }}
          name="cvc"
          rules={[{ required: true, message: "Please input your credit card cvc number!" }]}>
          <Input
            type="text"
            name="cvc"
            placeholder="CVC"
            value={state.cvc.trim()}
            maxLength={3}
            minLength={3}
            onChange={handleInputChange}
            onFocus={handleInputFocus}
          />
        </Form.Item>
      </Form>
    </div>
  );
};
