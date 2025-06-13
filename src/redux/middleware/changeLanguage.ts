import { Middleware } from "redux";
import i18n from "../../i18n/config";
import { CHANGE_LANGUAGE } from "../reducers/language/languageActions";

export const changeLanguage: Middleware = (store) => (next) => (action) => {
  if (action.type === CHANGE_LANGUAGE) {
    i18n.changeLanguage(action.payload);
  }
  next(action);
};
