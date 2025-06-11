export const CHANGE_LANGUAGE = "CHANGE_LANGUAGE";

export const changeLanguageActionCreator = (language: "zh" | "en") => ({
  type: CHANGE_LANGUAGE,
  payload: language,
});
