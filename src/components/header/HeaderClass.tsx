import React from "react";
import logo from "../../assets/logo.svg";
import styles from "./Header.module.css";
import { Layout, Typography, Input, Menu, Button, Dropdown, message, MenuProps } from "antd";
import { GlobalOutlined } from "@ant-design/icons";
// import { useLocation, useParams, useHref, useNavigate, useNavigation, useBeforeUnload } from "react-router-dom";
import withRouter, { RouteComponentProps } from "../../utils/withRouter";
import store, { RootState } from "../../redux/store";
// import { LanguageState } from "../../redux/reducers/language/languageReducer";
import { changeLanguageActionCreator } from "../../redux/reducers/language/languageActions";
import { WithTranslation, withTranslation } from "react-i18next";
import { connect } from "react-redux";
import { Dispatch } from "redux";

// interface HeaderState extends LanguageState {}

const mapStateToProps = (state: RootState) => {
  return {
    language: state.language.language,
    languageList: state.language.languageList,
  };
};

const mapDispatchToProps = (dispatch: Dispatch) => {
  return {
    changeLanguage: (lang: "zh" | "en") => {
      const action = changeLanguageActionCreator(lang);
      dispatch(action as any);
    },
  };
};

type PropsType = RouteComponentProps &
  WithTranslation &
  ReturnType<typeof mapStateToProps> &
  ReturnType<typeof mapDispatchToProps>;

class HeaderComponent extends React.Component<PropsType> {
  handleMenuClick: MenuProps["onClick"] = (e) => {
    // message.info("Click on menu item. " + e.key);
    // const action = changeLanguageActionCreator(e.key as "zh" | "en");
    // store.dispatch(action);
    this.props.changeLanguage(e.key as "zh" | "en");
  };

  render(): React.ReactNode {
    const { navigate, t } = this.props;
    const { language, languageList } = this.props;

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

export const HeaderClass = connect(mapStateToProps, mapDispatchToProps)(withTranslation()(withRouter(HeaderComponent)));
