import {
  GET_LAPTOP_ERROR,
  GET_LAPTOP_LOADING,
  GET_LAPTOP_SUCCESS,
} from "../ActionsTypes/laptopActionTypes";
import axios from "axios";

export const getAllLaptops = () => async (dispatch) => {
  dispatch({ type: GET_LAPTOP_LOADING });
  try {
    const result = await axios.get("api/laptops/get_all_laptops");
    dispatch({ type: GET_LAPTOP_SUCCESS, payload: result.data });
  } catch (error) {
    dispatch({ type: GET_LAPTOP_ERROR, payload: error.response.data });
  }
};

export const getLaptopById = (id) => async (dispatch) => {
  dispatch({ type: GET_LAPTOP_LOADING });
  try {
    const result = await axios.get(`api/laptops/get_laptop_by_id/${id}`);
    dispatch({
      type: GET_LAPTOP_SUCCESS,
      payload: { laptop: result.data, success: true },
    });
  } catch (error) {
    dispatch({
      type: GET_LAPTOP_ERROR,
      payload: error.response?.data || { errors: "Failed to find laptop" },
    });
  }
};

export const addLaptop = (laptopData) => async (dispatch) => {
  try {
    console.log("Sending to backend:", laptopData);
    const result = await axios.post("/api/laptops/add_laptop", laptopData);
    console.log("Backend response:", result.data);

    
    await dispatch(getAllLaptops());

    return result.data;
  } catch (error) {
    console.log("Error details:", error.response?.data);
    throw error;
  }
};