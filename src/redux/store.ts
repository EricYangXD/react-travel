import { LanguageActionTypes } from "./reducers/language/languageActions";
import { createStore, applyMiddleware } from "redux";
import thunk from "redux-thunk";

import { languageReducer, LanguageState } from "./reducers";

const store = createStore<LanguageState, LanguageActionTypes>(languageReducer);

export type RootState = ReturnType<typeof store.getState>;

export default store;
