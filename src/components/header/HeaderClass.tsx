import React from "react";
import logo from "../../assets/logo.svg";
import styles from "./Header.module.css";
import { Layout, Typography, Input, Menu, Button, Dropdown, message, MenuProps } from "antd";
import { GlobalOutlined } from "@ant-design/icons";
// import { useLocation, useParams, useHref, useNavigate, useNavigation, useBeforeUnload } from "react-router-dom";
import withRouter, { RouteComponentProps } from "../../utils/withRouter";
import store from "../../redux/store";
import { LanguageState } from "../../redux/reducers/language/languageReducer";
import { changeLanguageActionCreator } from "../../redux/reducers/language/languageActions";
import { WithTranslation, withTranslation } from "react-i18next";

interface HeaderState extends LanguageState {}
// {
//   language: "zh" | "en";
//   languageList: { name: string; code: string }[];
// }

class HeaderComponent extends React.Component<RouteComponentProps & WithTranslation, HeaderState> {
  constructor(props: RouteComponentProps & WithTranslation) {
    super(props);

    // 初始化state
    const storeState = store.getState();

    this.state = {
      language: storeState.language,
      languageList: storeState.languageList,
    };
    // 订阅store
    store.subscribe(() => {
      const storeState = store.getState();
      this.setState({
        language: storeState.language,
        // languageList: storeState.languageList,
      });
    });
  }

  // menuClickHandler = (e: React.MouseEvent<HTMLButtonElement>) => {
  //   console.log(e);
  //   // this.setState({
  //   //   language: e.key,
  //   // });
  // };

  // menuClickHandler = (e) => {
  //   console.log(e);
  //   const action = {
  //     type: "change_language",
  //     payload: e.key,
  //   };
  //   store.dispatch(action);
  // };

  // handleButtonClick = (e: React.MouseEvent<HTMLButtonElement>) => {
  //   message.info("Click on left button.");
  //   console.log("click left button", e);
  // };

  handleMenuClick: MenuProps["onClick"] = (e) => {
    message.info("Click on menu item. " + e.key);
    // this.setState({ language: e.key as "zh" | "en" });
    // const actionType = "CHANGE_LANGUAGE";
    const action = changeLanguageActionCreator(e.key as "zh" | "en");
    // const action = {
    //   type: actionType,
    //   payload: e.key as "zh" | "en",
    // };
    store.dispatch(action);
  };

  render(): React.ReactNode {
    const { navigate, t } = this.props;
    const { language, languageList } = this.state;

    return (
      <>
        {/* top-header */}
        <div className={styles["top-header"]}>
          <div className={styles.inner}>
            <Typography.Text style={{ marginRight: 15 }}>{t("header.slogan")}</Typography.Text>
            <Dropdown.Button
              style={{ display: "contents" }}
              menu={{
                items: languageList.map((item) => ({
                  key: item.code,
                  label: item.name,
                })),
                onClick: this.handleMenuClick,
              }}
              // onClick={this.handleButtonClick}
              // trigger={["click", "hover"]}
              // overlay={
              //   <Menu
              //     onClick={this.menuClickHandler}
              //     items={this.state.languageList.map((l) => {
              //       return { key: l.code, label: l.name };
              //     })}
              //   />
              // }
              icon={<GlobalOutlined />}>
              {language === "zh" ? "中文" : "English"}
            </Dropdown.Button>
            <Button.Group className={styles["button-group"]}>
              <Button onClick={() => navigate("/register")}>{t("header.register")}</Button>
              <Button onClick={() => navigate("/signin")}>{t("header.signin")}</Button>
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
            <Input.Search placeholder={t("header.search_placeholder")} className={styles["search-input"]} />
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
  }
}

export const HeaderClass = withTranslation()(withRouter(HeaderComponent));
