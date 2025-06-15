import React, { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import { Col, Row, Spin, DatePicker, Space, Typography, Divider, Anchor, Menu } from "antd";
import axios from "axios";
import { Footer, Header, ProductIntro, ProductComments } from "../../components";
import styles from "./DetailPage.module.css";
import { commentMockData } from "./mockup";

type MatchParams = {
  id: string;
  // product: string;
};

// const { RangePicker } = DatePicker;

export const DetailPage: React.FC = () => {
  const { id } = useParams<MatchParams>();
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [product, setProduct] = useState<any>(null);

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      try {
        const { data } = await axios.get(`/api/touristRoutes/${id}`);
        console.log(data);
        setLoading(false);
        setProduct(data);
      } catch (error) {
        setLoading(false);
        setError(error instanceof Error ? error.message : "error");
      }
    };
    fetchData();
  }, [id]);

  if (loading) {
    return <Spin style={{ margin: "100px auto", width: "100%" }} />;
  }

  if (error) {
    return <div>网站出错了：{error}</div>;
  }

  return (
    <>
      <Header />
      <div className={styles["page-content"]}>
        <div className={styles["product-intro-container"]}>
          <Row>
            <Col span={13}>
              <ProductIntro
                title={product.title}
                shortDescription={product.description}
                price={product.originalPrice}
                coupons={product.coupons}
                points={product.points}
                discount={product.price}
                rating={product.rating}
                pictures={product.touristRoutePictures.map((p) => p.url)}
              />
            </Col>
            <Col span={11} style={{ position: "relative" }}>
              <div style={{ position: "relative" }}>
                {/* 有bug */}
                <DatePicker.RangePicker
                  open={true}
                  getPopupContainer={(triggerNode) => triggerNode.parentNode as HTMLElement}
                  style={{ marginTop: 20 }}
                />
              </div>
            </Col>
          </Row>
        </div>
        {/* 锚点菜单，点击直接跳转到对应区域，href和区域id对应起来就可以了 */}
        <Anchor className={styles["product-detail-anchor"]}>
          <Menu mode="horizontal">
            <Menu.Item key="1">
              <Anchor.Link href="#features" title="产品特色"></Anchor.Link>
            </Menu.Item>
            <Menu.Item key="3">
              <Anchor.Link href="#fees" title="费用"></Anchor.Link>
            </Menu.Item>
            <Menu.Item key="4">
              <Anchor.Link href="#notes" title="预订须知"></Anchor.Link>
            </Menu.Item>
            <Menu.Item key="5">
              <Anchor.Link href="#comments" title="用户评价"></Anchor.Link>
            </Menu.Item>
          </Menu>
        </Anchor>
        <div className={styles["product-detail-container"]} id="features">
          <Divider orientation="center">
            <Typography.Title level={3}>产品特色</Typography.Title>
          </Divider>
          <div dangerouslySetInnerHTML={{ __html: product.features }} style={{ marginTop: 50 }}></div>
        </div>
        <div className={styles["product-detail-container"]} id="fees">
          <Divider orientation="center">
            <Typography.Title level={3}>产品费用</Typography.Title>
          </Divider>
          <div dangerouslySetInnerHTML={{ __html: product.fees }} style={{ marginTop: 50 }}></div>
        </div>
        <div className={styles["product-detail-container"]} id="notes">
          <Divider orientation="center">
            <Typography.Title level={3}>预订须知</Typography.Title>
          </Divider>
          <div dangerouslySetInnerHTML={{ __html: product.notes }} style={{ marginTop: 50 }}></div>
        </div>
        <div className={styles["product-detail-container"]} id="comments">
          <Divider orientation="center">
            <Typography.Title level={3}>用户评价</Typography.Title>
          </Divider>
          <ProductComments data={commentMockData} />
        </div>
      </div>
      <Footer />
    </>
  );
};
