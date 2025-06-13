import React, { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import { Col, Row, Spin, DatePicker, Space } from "antd";
import axios from "axios";
import { Footer, Header, ProductIntro } from "../../components";
import styles from "./DetailPage.module.css";

type MatchParams = {
  id: string;
  // product: string;
};

const { RangePicker } = DatePicker;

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
              <RangePicker open style={{ marginTop: 20 }} />
            </Col>
          </Row>
        </div>
        <div className={styles["product-detail-anchor"]}></div>
        <div className={styles["product-detail-container"]} id="feature"></div>
        <div className={styles["product-detail-container"]} id="fees"></div>
        <div className={styles["product-detail-container"]} id="notes"></div>
        <div className={styles["product-detail-container"]} id="comments"></div>
      </div>
      <Footer />
    </>
  );
};
