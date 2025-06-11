import React from "react";
import styles from "./HomePage.module.css";
import { Header, HeaderClass, Footer, SideMenu, Carousel, ProductCollection, Cooperation } from "../../components";
import { Row, Col, Typography } from "antd";
import { productList1, productList2, productList3 } from "./mockups";
import sideImage1 from "../../assets/images/sider_2019_02-04.png";
import sideImage2 from "../../assets/images/sider_2019_02-04-2.png";
import sideImage3 from "../../assets/images/sider_2019_12-09.png";
import withRouter, { RouteComponentProps } from "../../utils/withRouter";

// 演示在类组件中使用redux
class HomePageComponent extends React.Component<RouteComponentProps> {
  render() {
    console.log(this.props);
    return (
      <>
        {/* <Header /> */}
        <HeaderClass />
        {/* content area */}
        <div className={styles["page-content"]}>
          <Row style={{ marginTop: 20 }}>
            <Col span={6}>
              <SideMenu />
            </Col>
            <Col span={18}>
              <Carousel />
            </Col>
          </Row>
          <ProductCollection
            title={
              <Typography.Title level={3} type="warning">
                爆款推荐
              </Typography.Title>
            }
            sideImage={sideImage1}
            products={productList1}></ProductCollection>
          <ProductCollection
            title={
              <Typography.Title level={3} type="danger">
                新品上市
              </Typography.Title>
            }
            sideImage={sideImage2}
            products={productList2}></ProductCollection>
          <ProductCollection
            title={
              <Typography.Title level={3} type="success">
                国内游推荐
              </Typography.Title>
            }
            sideImage={sideImage3}
            products={productList3}></ProductCollection>
          <Cooperation />
        </div>
        <Footer />
      </>
    );
  }
}

export const HomePage = withRouter(HomePageComponent);
