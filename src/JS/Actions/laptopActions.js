import {
  GET_LAPTOP_BY_ID_ERROR,
  GET_LAPTOP_BY_ID_LOADING,
  GET_LAPTOP_BY_ID_SUCCESS,
  GET_LAPTOP_ERROR,
  GET_LAPTOP_LOADING,
  GET_LAPTOP_SUCCESS,
} from "../ActionsTypes/laptopActionTypes";
import axios from "axios";

export const getAllLaptops = () => async (dispatch) => {
  dispatch({ type: GET_LAPTOP_LOADING });
  try {
    const result = await axios.get("/api/laptops/get_all_laptops");
    console.log("All laptops response:", result.data);
    dispatch({ type: GET_LAPTOP_SUCCESS, payload: result.data });
  } catch (error) {
    dispatch({
      type: GET_LAPTOP_ERROR,
      payload: error.response?.data || { errors: "Failed to fetch laptops" },
    });
  }
};

export const getLaptopById = (id) => async (dispatch) => {
  dispatch({ type: GET_LAPTOP_BY_ID_LOADING });
  try {
    const result = await axios.get(`/api/laptops/get_laptop_by_id/${id}`);
    console.log("Single laptop response:", result.data);
    dispatch({
      type: GET_LAPTOP_BY_ID_SUCCESS,
      payload: { laptop: result.data.laptop, success: true },
    });
  } catch (error) {
    console.log("Error:", error);
    dispatch({
      type: GET_LAPTOP_BY_ID_ERROR,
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

export const deleteLaptop = (id) => async (dispatch) => {
  try {
    const result = await axios.delete(`/api/laptops/delete_laptop_by_id/${id}`);
    console.log("Delete response:", result.data);
    // Refresh the laptops list
    await dispatch(getAllLaptops());
    return result.data;
  } catch (error) {
    console.log("Error deleting laptop:", error);
    throw error;
  }
};

export const updateLaptop = (id, laptopData) => async (dispatch) => {
  try {
    const result = await axios.put(
      `/api/laptops/update_laptop_by_id/${id}`,
      laptopData,
    );
    console.log("Update response:", result.data);
    // Refresh the laptops list
    await dispatch(getAllLaptops());
    return result.data;
  } catch (error) {
    console.log("Error updating laptop:", error);
    throw error;
  }
};

