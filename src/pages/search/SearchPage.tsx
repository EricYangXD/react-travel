import React, { useEffect } from "react";
import { useLocation, useParams } from "react-router-dom";
import { Spin } from "antd";
import { Header, Footer, FilterArea, ProductList } from "../../components";
import styles from "./SearchPage.module.css";
import { getProductSearch } from "../../redux/rtk/productSearch/slice";
import { useSelector, useAppDispatch } from "../../redux/hooks";
import { MainLayout } from "../../layouts/mainLayout";
import { AnyAction } from "@reduxjs/toolkit";

type MatchParams = {
  keyword: string;
};

export const SearchPage: React.FC = () => {
  const { keyword } = useParams<MatchParams>();
  const loading = useSelector((state) => state.productSearch.loading);
  const error = useSelector((state) => state.productSearch.error);
  const productList = useSelector((state) => state.productSearch.data);
  const pagination = useSelector((state) => state.productSearch.pagination);
  const dispatch = useAppDispatch();
  const location = useLocation();

  useEffect(() => {
    console.log(keyword);
    if (keyword) {
      dispatch(getProductSearch({ keyword, nextPage: 1, pageSize: 10 }) as unknown as AnyAction);
    }
  }, [dispatch, keyword, location]);

  const onPageChange = (nextPage, pageSize) => {
    if (keyword) {
      dispatch(
        getProductSearch({
          keyword,
          nextPage,
          pageSize,
        }) as any
      );
    }
  };

  if (loading) {
    return (
      <Spin
        size="large"
        style={{
          marginTop: 200,
          marginBottom: 200,
          marginLeft: "auto",
          marginRight: "auto",
          width: "100%",
        }}
      />
    );
  }

  if (error) {
    return <div>网站出错了：{error}</div>;
  }

  if (productList?.length === 0) {
    return <div>没有搜索到相关产品</div>;
  }

  return (
    <MainLayout>
      <div className={styles["page-content"]}>
        {/* filter */}
        <div className={styles["product-list-container"]}>
          <FilterArea />
        </div>
        {/* product list */}
        <div className={styles["product-list-container"]}>
          {productList?.length > 0 ? (
            <ProductList data={productList} paging={pagination} onPageChange={onPageChange} />
          ) : (
            <div style={{ margin: "auto", textAlign: "center", width: "100%", fontSize: 20 }}>没有搜索到相关产品</div>
          )}
          {/* <ProductList data={productList} paging={pagination} onPageChange={onPageChange} /> */}
        </div>
      </div>
    </MainLayout>
  );
};
