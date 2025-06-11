import React from "react";
import logo from "../../assets/logo.svg";
import styles from "./Header.module.css";
import { Layout, Typography, Input, Menu, Button, Dropdown, message, MenuProps } from "antd";
import { GlobalOutlined } from "@ant-design/icons";
// import { useLocation, useParams, useHref, useNavigate, useNavigation, useBeforeUnload } from "react-router-dom";
import withRouter, { RouteComponentProps } from "../../utils/withRouter";
import store from "../../redux/store";
import { LanguageState } from "../../redux/reducers/languageReducer";

interface HeaderState extends LanguageState {}
// {
//   language: "zh" | "en";
//   languageList: { name: string; code: string }[];
// }

class HeaderComponent extends React.Component<RouteComponentProps, HeaderState> {
  constructor(props: RouteComponentProps) {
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
    const actionType = "CHANGE_LANGUAGE";
    // const action = changeLanguageActionCreator();
    const action = {
      type: actionType,
      payload: e.key as "zh" | "en",
    };
    store.dispatch(action);
  };

  render(): React.ReactNode {
    const navigate = this.props.navigate;
    const { language, languageList } = this.state;
    console.log(language);
    console.log(languageList);

    return (
      <>
        {/* top-header */}
        <div className={styles["top-header"]}>
          <div className={styles.inner}>
            <Typography.Text style={{ marginRight: 15 }}>旅游让生活更幸福</Typography.Text>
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
              <Button onClick={() => navigate("/register")}>注册</Button>
              <Button onClick={() => navigate("/signin")}>登陆</Button>
            </Button.Group>
          </div>
        </div>
        <div className={styles["app-header"]}>
          <Layout.Header className={styles["main-header"]}>
            <span onClick={() => navigate("/")}>
              <img src={logo} alt="logo" className={styles["App-logo"]} />
              <Typography.Title level={3} className={styles.title}>
                慕课旅游网
              </Typography.Title>
            </span>
            <Input.Search placeholder="请输入旅游目的地、主题、或关键字" className={styles["search-input"]} />
          </Layout.Header>
          <Menu
            mode={"horizontal"}
            className={styles["main-menu"]}
            items={[
              { key: "1", label: "旅游首页" },
              { key: "2", label: "周末游" },
              { key: "3", label: "跟团游" },
              { key: "4", label: "自由行" },
              { key: "5", label: "私家团" },
              { key: "6", label: "邮轮" },
              { key: "7", label: "酒店+景点" },
              { key: "8", label: "当地玩乐" },
              { key: "9", label: "主题游" },
              { key: "10", label: "定制游" },
              { key: "11", label: "游学" },
              { key: "12", label: "签证" },
              { key: "13", label: "企业游" },
              { key: "14", label: "高端游" },
              { key: "15", label: "爱玩户外" },
              { key: "16", label: "保险" },
            ]}
          />
        </div>
      </>
    );
  }
}

export const HeaderClass = withRouter(HeaderComponent);
