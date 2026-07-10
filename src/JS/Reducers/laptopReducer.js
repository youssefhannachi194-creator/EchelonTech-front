import {
  GET_LAPTOP_BY_ID_ERROR,
  GET_LAPTOP_BY_ID_LOADING,
  GET_LAPTOP_BY_ID_SUCCESS,
  GET_LAPTOP_ERROR,
  GET_LAPTOP_LOADING,
  GET_LAPTOP_SUCCESS,
} from "../ActionsTypes/laptopActionTypes";

const initialState = {
  load: false,
  errors: null,
  success: null,
  laptops: [],
  laptop: null,
};

const laptopReducer = (state = initialState, { type, payload }) => {
  switch (type) {
    case GET_LAPTOP_LOADING:
      return { ...state, load: true, errors: null, success: null };
    case GET_LAPTOP_SUCCESS:
        return {
          ...state,
          load: false,
          laptops: payload.laptops,
          errors: null,
          success: payload.success,
        };

    case GET_LAPTOP_ERROR:
      return { ...state, load: false, errors: payload.errors, success: null };

    case GET_LAPTOP_BY_ID_LOADING:
      return { ...state, load: true, errors: null, success: null };

    case GET_LAPTOP_BY_ID_SUCCESS:
      return {
        ...state, load: false, laptop: payload.laptop,
          errors: null,
          success: payload.success,
      }

      case GET_LAPTOP_BY_ID_ERROR:
        return { ...state, load: false, errors: payload.errors, success: null };
    default:
      return state;
  }
};

export default laptopReducer;
