import { LanguageActionTypes } from "./reducers/language/languageActions";
import { createStore, applyMiddleware, combineReducers } from "redux";
import thunk from "redux-thunk";

import { languageReducer, LanguageState, recommendReducer } from "./reducers";
import { actionLog } from "./middleware/actionLog";
import { changeLanguage } from "./middleware/changeLanguage";

const rootReducer = combineReducers({
  language: languageReducer,
  recommend: recommendReducer,
});

const store = createStore(rootReducer, applyMiddleware(thunk, actionLog, changeLanguage));
// const store = createStore<LanguageState, LanguageActionTypes>(rootReducer);

export type RootState = ReturnType<typeof store.getState>;

export default store;
