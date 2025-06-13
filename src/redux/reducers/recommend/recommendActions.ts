import axios from "axios";
import { ThunkAction } from "redux-thunk";
import { RootState } from "../../store";

export const FETCH_RECOMMEND_START = "FETCH_RECOMMEND_START";
export const FETCH_RECOMMEND_SUCCESS = "FETCH_RECOMMEND_SUCCESS";
export const FETCH_RECOMMEND_FAILURE = "FETCH_RECOMMEND_FAILURE";

interface FetchRecommendStartAction {
  type: typeof FETCH_RECOMMEND_START;
}

interface FetchRecommendSuccessAction {
  type: typeof FETCH_RECOMMEND_SUCCESS;
  payload: any;
}

interface FetchRecommendFailureAction {
  type: typeof FETCH_RECOMMEND_FAILURE;
  payload: any;
}

// 多个action的类型聚合到一起再导出
export type RecommendActionTypes =
  | FetchRecommendStartAction
  | FetchRecommendSuccessAction
  | FetchRecommendFailureAction;

export const fetchRecommendStartActionCreator = (): FetchRecommendStartAction => ({
  type: FETCH_RECOMMEND_START,
});

export const fetchRecommendSuccessActionCreator = (recommend: any): FetchRecommendSuccessAction => ({
  type: FETCH_RECOMMEND_SUCCESS,
  payload: recommend,
});

export const fetchRecommendFailureActionCreator = (error: any): FetchRecommendFailureAction => ({
  type: FETCH_RECOMMEND_FAILURE,
  payload: error,
});

export const fetchDataActionCreator = (): ThunkAction<void, RootState, unknown, RecommendActionTypes> => {
  return async (dispatch, getState) => {
    dispatch(fetchRecommendStartActionCreator());
    try {
      const { data } = await axios.get("/api/productCollections");
      dispatch(fetchRecommendSuccessActionCreator(data));
    } catch (error) {
      dispatch(fetchRecommendFailureActionCreator(error));
    }
  };
};
