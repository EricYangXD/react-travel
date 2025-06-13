import { LanguageActionTypes } from "./reducers/language/languageActions";
import { createStore, applyMiddleware, combineReducers } from "redux";
import thunk from "redux-thunk";

import { languageReducer, LanguageState, recommendReducer } from "./reducers";

const rootReducer = combineReducers({
  language: languageReducer,
  recommend: recommendReducer,
});

const store = createStore(rootReducer, applyMiddleware(thunk));
// const store = createStore<LanguageState, LanguageActionTypes>(rootReducer);

export type RootState = ReturnType<typeof store.getState>;

export default store;
