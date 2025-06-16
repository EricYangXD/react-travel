import React, { useState, useEffect } from "react";
import styles from "./SignInForm.module.css";
import { Form, Input, Button, Checkbox } from "antd";
import { getUserInfo } from "../../redux/rtk/userInfo/slice";
import { useSelector, useAppDispatch } from "../../redux/hooks";
import { useNavigate } from "react-router-dom";

// "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiJlMmMxMDc3Zi1iNDFmLTQwMjMtODM2YS1mZDJmMDBkM2I2MTAiLCJuYmYiOjE3NTAwODA3ODMsImV4cCI6MTc1MDE2NzE4MywiaXNzIjoiZmFrZXhpZWNoZW5nLmNvbSIsImF1ZCI6ImZha2V4aWVjaGVuZy5jb20ifQ.37duvy_IwkvZ-fU5kjkmfSKGYARNmVivjvatqUoGW2g"

const layout = {
  labelCol: { span: 8 },
  wrapperCol: { span: 16 },
};

const tailLayout = {
  wrapperCol: { offset: 8, span: 16 },
};

export const SignInForm = () => {
  const loading = useSelector((state) => state.userInfo.loading);
  const error = useSelector((state) => state.userInfo.error);
  const jwt = useSelector((state) => state.userInfo.token);
  const dispatch = useAppDispatch();
  const navigate = useNavigate();

  useEffect(() => {
    if (jwt) {
      navigate("/home");
    }
  }, [jwt, navigate]);

  const onFinish = (values: any) => {
    console.log("Success:", values);
    dispatch(
      getUserInfo({
        email: values.username,
        password: values.password,
      }) as any
    );
  };

  const onFinishFailed = (errorInfo: any) => {
    console.log("Failed:", errorInfo);
  };

  return (
    <Form
      {...layout}
      name="basic"
      initialValues={{ remember: true }}
      onFinish={onFinish}
      onFinishFailed={onFinishFailed}
      className={styles["register-form"]}>
      <Form.Item label="Username" name="username" rules={[{ required: true, message: "Please input your username!" }]}>
        <Input />
      </Form.Item>

      <Form.Item label="Password" name="password" rules={[{ required: true, message: "Please input your password!" }]}>
        <Input.Password />
      </Form.Item>

      <Form.Item {...tailLayout} name="remember" valuePropName="checked">
        <Checkbox>Remember me</Checkbox>
      </Form.Item>

      <Form.Item {...tailLayout}>
        <Button type="primary" htmlType="submit" loading={loading}>
          Submit
        </Button>
      </Form.Item>
    </Form>
  );
};
