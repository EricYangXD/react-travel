import React from "react";
import styles from "./Cooperation.module.css";
import { Divider, Typography, Row, Col } from "antd";

import company1 from "../../assets/images/facebook-807588_640.png";
import company2 from "../../assets/images/follow-826033_640.png";
import company3 from "../../assets/images/icon-720944_640.png";
import company4 from "../../assets/images/microsoft-80658_640.png";

export const Cooperation: React.FC = () => {
  return (
    <div className={styles.cooperation}>
      <Divider orientation="left">
        <Typography.Title level={3}>合作企业</Typography.Title>
      </Divider>

      <Row>
        <Col span={6}>
          <img src={company1} alt="facebook" style={{ width: "80%", display: "block", margin: "0 auto" }} />
        </Col>
        <Col span={6}>
          <img src={company2} alt="instagram" style={{ width: "80%", display: "block", margin: "0 auto" }} />
        </Col>
        <Col span={6} style={{ display: "flex", justifyContent: "center", alignItems: "center" }}>
          <img src={company3} alt="youtube" style={{ width: "80%", display: "block", margin: "0 auto" }} />
        </Col>
        <Col span={6}>
          <img src={company4} alt="microsoft" style={{ width: "80%", display: "block", margin: "0 auto" }} />
        </Col>
      </Row>
    </div>
  );
};
