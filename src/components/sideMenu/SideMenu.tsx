import React from "react";
import styles from "./SideMenu.module.css";
import { Menu } from "antd";
import { sideMenuList } from "./mockup";
import { GifOutlined } from "@ant-design/icons";

export const SideMenu: React.FC = () => {
  return (
    <Menu
      className={styles["side-menu"]}
      mode={"vertical"}
      items={sideMenuList.map((m) => ({
        key: m.title,
        label: m.title,
        icon: <GifOutlined />,
        children: m.subMenu.map((sm) => ({
          key: sm.title,
          label: sm.title,
          icon: <GifOutlined />,
          children: sm.subMenu.map((ssm) => ({
            key: ssm,
            label: ssm,
            icon: <GifOutlined />,
          })),
        })),
      }))}></Menu>
  );
};
