import React from "react";
import styles from "./HomePage.module.css";
import { Header, HeaderClass, Footer, SideMenu, Carousel, ProductCollection, Cooperation } from "../../components";
import { Row, Col, Typography, Spin } from "antd";
// import { productList1, productList2, productList3 } from "./mockups";
import sideImage1 from "../../assets/images/sider_2019_02-04.png";
import sideImage2 from "../../assets/images/sider_2019_02-04-2.png";
import sideImage3 from "../../assets/images/sider_2019_12-09.png";
import withRouter, { RouteComponentProps } from "../../utils/withRouter";
import { withTranslation, WithTranslation } from "react-i18next";
// import axios from "axios";
import { connect } from "react-redux";
// import { Dispatch } from "redux";
import { RootState } from "../../redux/store";
import {
  fetchDataActionCreator,
  // fetchRecommendFailureActionCreator,
  // fetchRecommendStartActionCreator,
  // fetchRecommendSuccessActionCreator,
} from "../../redux/reducers/recommend/recommendActions";
import { MainLayout } from "../../layouts/mainLayout";

const mapStateToProps = (state: RootState) => {
  return {
    productList: state.recommend.recommendList,
    loading: state.recommend.loading,
    error: state.recommend.error,
  };
};

const mapDispatchToProps = (dispatch) => {
  return {
    fetchData: () => {
      dispatch(fetchDataActionCreator());
    },
    // fetchStart: () => {
    //   const action = fetchRecommendStartActionCreator();
    //   dispatch(action as any);
    // },
    // fetchSuccess: (data: any) => {
    //   const action = fetchRecommendSuccessActionCreator(data);
    //   dispatch(action as any);
    // },
    // fetchFailure: (error: string) => {
    //   const action = fetchRecommendFailureActionCreator(error);
    //   dispatch(action as any);
    // },
  };
};

type PropsType = RouteComponentProps &
  WithTranslation &
  ReturnType<typeof mapStateToProps> &
  ReturnType<typeof mapDispatchToProps>;

// 演示在类组件中使用redux
class HomePageComponent extends React.Component<PropsType> {
  componentDidMount() {
    // 使用redux-thunk
    this.props.fetchData();
    // 不使用redux-thunk
    // this.props.fetchStart();
    // try {
    //   const { data } = await axios.get("http://82.157.43.234:8080/api/productCollections", {
    //     headers: {
    //       "Content-Type": "application/json",
    //       "x-icode": "7B97B7D54876B967",
    //     },
    //   });
    //   console.log(data);
    //   this.props.fetchSuccess(data);
    // } catch (error) {
    //   if (error instanceof Error) {
    //     this.props.fetchFailure(error.message);
    //   }
    // }
  }

  render() {
    const { t, productList, loading, error } = this.props;

    if (loading) {
      return <Spin style={{ margin: "100px auto", width: "100%" }} />;
    }

    if (error) {
      return <div>网站出错了：{error}</div>;
    }

    return (
      <MainLayout>
        {/* <HeaderClass /> */}
        {/* content area */}
        {productList.length > 0 && (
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
                  {t("home_page.hot_recommended")}
                </Typography.Title>
              }
              sideImage={sideImage1}
              products={productList[0].touristRoutes}></ProductCollection>
            <ProductCollection
              title={
                <Typography.Title level={3} type="danger">
                  {t("home_page.new_arrival")}
                </Typography.Title>
              }
              sideImage={sideImage2}
              products={productList[1].touristRoutes}></ProductCollection>
            <ProductCollection
              title={
                <Typography.Title level={3} type="success">
                  {t("home_page.domestic_travel")}
                </Typography.Title>
              }
              sideImage={sideImage3}
              products={productList[2].touristRoutes}></ProductCollection>
            <Cooperation />
          </div>
        )}
      </MainLayout>
    );
  }
}

export const HomePage = connect(mapStateToProps, mapDispatchToProps)(withTranslation()(withRouter(HomePageComponent)));
