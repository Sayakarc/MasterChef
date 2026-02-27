import axios, { AxiosResponse } from "axios";
import { call, put, takeLatest } from "redux-saga/effects";
import { fetchFilterFailure, fetchFilterRequest, fetchFilterSuccess, filterFailure, filterRequest, filterSuccess } from "./filterSlice";


function* handleFetchList() : any {
    try {
        const url_area = `https://www.themealdb.com/api/json/v1/1/list.php?a=list`; 
        const url_category = `https://www.themealdb.com/api/json/v1/1/list.php?c=list`; 
        const url_ingredients = `https://www.themealdb.com/api/json/v1/1/list.php?i=list`; 

        const response_area= yield call(
          axios.get,
          url_area,
        );
        const response_ingredients= yield call(
          axios.get,
          url_ingredients,
        );
        const response_category= yield call(
          axios.get,
          url_category,
        );
        yield put(filterSuccess({ area: response_area.data.meals, category: response_category.data.meals, ingredients: response_ingredients.data.meals}));
    } catch (error) {
        yield put(filterFailure((error as any).message));
    }
}

function* handleFetchItems(action: any): any {
  try {
    const parameter = (action as any).payload.activeType;
    const value = action.payload.selectedValue;

    const url = `https://www.themealdb.com/api/json/v1/1/filter.php?${parameter}=${value}`; 
    console.log(url);
    
    const response = yield call(
      axios.get,
      url,
    );
    console.log(response.data.meals || null);
    yield put(fetchFilterSuccess(response.data.meals || null));
  } catch (error) {
      yield put(fetchFilterFailure((error as any).message));
  }
}

export function* filterSaga () {
    yield takeLatest(filterRequest.type, handleFetchList)
    yield takeLatest(fetchFilterRequest.type, handleFetchItems)
}