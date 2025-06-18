import React, { useEffect } from "react";
import logo from "../../assets/logo.svg";
import styles from "./Header.module.css";
import { Layout, Typography, Input, Menu, Button, Dropdown, Badge } from "antd";
import { GlobalOutlined, ShoppingCartOutlined } from "@ant-design/icons";
import { useLocation, useParams, useHref, useNavigate, useNavigation, useBeforeUnload } from "react-router-dom";
import { useTranslation, WithTranslation, withTranslation } from "react-i18next";
// 自定义useSelector解耦，便于组件复用
import { useSelector } from "../../redux/hooks";
import { useDispatch } from "react-redux";
import { changeLanguageActionCreator, ChangeLanguageAction } from "../../redux/reducers/language/languageActions";
import { jwtDecode, JwtPayload as DefaultJwtPayload } from "jwt-decode";
import { userInfoSlice } from "../../redux/rtk/userInfo/slice";

interface JwtPayload extends DefaultJwtPayload {
  username: string;
}

export const Header: React.FC = () => {
  // const location = useLocation();
  // const history = useHistory();
  // const { path, url } = useRouteMatch();
  // const { id } = useParams<{ id: string }>();
  const [username, setUsername] = React.useState<string>("Eric");

  const navigate = useNavigate();
  const { t } = useTranslation();

  const language = useSelector((state) => state.language.language);
  const languageList = useSelector((state) => state.language.languageList);
  const jwt = useSelector((state) => state.userInfo.token);

  const shoppingCartItems = useSelector((state) => state.shoppingCart.items);
  const shoppingCartLoading = useSelector((state) => state.shoppingCart.loading);

  const dispatch = useDispatch();

  useEffect(() => {
    if (jwt) {
      const decoded = jwtDecode<JwtPayload>(jwt);
      setUsername(decoded.username || "Eric");
    }
  }, [jwt]);

  const handleLanguageChange = (e: any) => {
    const action = changeLanguageActionCreator(e.key as "zh" | "en");
    dispatch(action as any);
  };

  const signOut = () => {
    dispatch(userInfoSlice.actions.logout());
    navigate("/home");
    // window.location.reload();
  };

  return (
    <>
      {/* top-header */}
      <div className={styles["top-header"]}>
        <div className={styles.inner}>
          <div>
            <Typography.Text style={{ marginRight: 15 }} type="danger" strong>
              {t("header.slogan")}
            </Typography.Text>
            <Dropdown.Button
              style={{ display: "contents" }}
              menu={{
                items: languageList.map((item) => ({
                  key: item.code,
                  label: item.name,
                })),
                onClick: handleLanguageChange,
              }}
              icon={<GlobalOutlined />}>
              {language === "zh" ? "语言" : "Language"}
            </Dropdown.Button>
          </div>

          <Button.Group className={styles["button-group"]}>
            {jwt ? (
              <>
                <span>
                  {t("header.welcome")}
                  <Typography.Text strong>{username}</Typography.Text>
                </span>
                <Badge size="small" count={shoppingCartItems.length}>
                  <Button
                    style={{ marginLeft: 20 }}
                    onClick={() => navigate("/shopping-cart")}
                    icon={<ShoppingCartOutlined />}
                    loading={shoppingCartLoading}>
                    {t("header.shoppingCart")}
                    {shoppingCartItems.length}
                  </Button>
                </Badge>
                <Button onClick={signOut} style={{ marginLeft: 20 }}>
                  {t("header.logout")}
                </Button>
              </>
            ) : (
              <>
                <Button onClick={() => navigate("/register")}>{t("header.register")}</Button>
                <Button onClick={() => navigate("/signin")}>{t("header.signin")}</Button>
              </>
            )}
          </Button.Group>
        </div>
      </div>
      <div className={styles["app-header"]}>
        <Layout.Header className={styles["main-header"]}>
          <span onClick={() => navigate("/")}>
            <img src={logo} alt="logo" className={styles["App-logo"]} />
            <Typography.Title level={3} className={styles.title}>
              {t("header.title")}
            </Typography.Title>
          </span>
          <Input.Search
            placeholder={t("header.search_placeholder")}
            className={styles["search-input"]}
            onSearch={(keyword) => navigate("/search/" + keyword)}
          />
        </Layout.Header>
        <Menu
          mode={"horizontal"}
          className={styles["main-menu"]}
          items={[
            { key: "1", label: t("header.home_page") },
            { key: "2", label: t("header.weekend") },
            { key: "3", label: t("header.group") },
            { key: "4", label: t("header.backpack") },
            { key: "5", label: t("header.private") },
            { key: "6", label: t("header.cruise") },
            { key: "7", label: t("header.hotel") },
            { key: "8", label: t("header.local") },
            { key: "9", label: t("header.theme") },
            { key: "10", label: t("header.custom") },
            { key: "11", label: t("header.study") },
            { key: "12", label: t("header.visa") },
            { key: "13", label: t("header.enterprise") },
            { key: "14", label: t("header.high_end") },
            { key: "15", label: t("header.outdoor") },
            { key: "16", label: t("header.insurance") },
          ]}
        />
      </div>
    </>
  );
};
