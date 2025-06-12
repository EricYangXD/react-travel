import {
  RecommendActionTypes,
  FETCH_RECOMMEND_FAILURE,
  FETCH_RECOMMEND_START,
  FETCH_RECOMMEND_SUCCESS,
} from "./recommendActions";

export interface RecommendState {
  recommendList: any[];
  loading: boolean;
  error: string | null;
}

const initState: RecommendState = {
  recommendList: [],
  loading: false,
  error: null,
};

export const recommendReducer = (state: RecommendState = initState, action: RecommendActionTypes) => {
  switch (action.type) {
    case FETCH_RECOMMEND_START:
      return {
        ...state,
        loading: true,
      };
    case FETCH_RECOMMEND_SUCCESS:
      return {
        ...state,
        loading: false,
        recommendList: action.payload,
      };
    case FETCH_RECOMMEND_FAILURE:
      return {
        ...state,
        loading: false,
        error: action.payload,
      };
    default:
      return state;
  }
};
