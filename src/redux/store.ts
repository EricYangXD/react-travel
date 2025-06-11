import { createStore, applyMiddleware } from "redux";
import thunk from "redux-thunk";

import { languageReducer, LanguageState, LanguageAction } from "./reducers";

const store = createStore<LanguageState, LanguageAction>(languageReducer);

export default store;
