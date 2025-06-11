import { CHANGE_LANGUAGE } from "../actions";

export interface LanguageState {
  language: "zh" | "en";
  languageList: { name: string; code: string }[];
}

export interface LanguageAction {
  type: string;
  payload: string;
}

const initState: LanguageState = {
  language: "zh",
  languageList: [
    { name: "中文", code: "zh" },
    { name: "English", code: "en" },
  ],
};

export const languageReducer = (state: LanguageState = initState, action: LanguageAction) => {
  console.log(state, action);
  switch (action.type) {
    case CHANGE_LANGUAGE:
      return { ...state, language: action.payload as "zh" | "en" };
    default:
      return state;
  }
};
