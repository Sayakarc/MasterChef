import { loadSuggestionsFailure, loadSuggestionsRequest, loadSuggestionsSuccess, searchMealFailure, searchMealRequest, searchMealSuccess, showSearchedFailure, showSearchedRequest, showSearchedSuccess } from "./recipeSlice";
import { call, put, takeEvery, takeLatest } from "redux-saga/effects";
import axios, { AxiosResponse } from 'axios';

interface MealResponse {
  meals: Array<{
    strMeal: string;
    idMeal: string;
  }>;
}
function* handleFetchSuggestion() {
    try {
        const url = `https://www.themealdb.com/api/json/v1/1/random.php`;
        
        const response: AxiosResponse<MealResponse> = yield call(axios.get , url);
        // console.log(response.data.meals || null);
        yield put(loadSuggestionsSuccess(response.data.meals));
    } catch (error) {
        yield put(loadSuggestionsFailure((error as any).message));
    }
}
function* handleFetchSearched(action: any) {
    try {
        const name = action.payload;
        const url = `https://www.themealdb.com/api/json/v1/1/search.php?s=${name}`;
        
        const response: AxiosResponse<MealResponse> = yield call(axios.get , url);
        // console.log(response.data.meals);
        yield put(searchMealSuccess(response.data.meals));
    } catch (error) {
        yield put(searchMealFailure((error as any).message));
    }
}
function* handleFetchSelected(action: any) {
    try {
        const name = action.payload;
        // console.log("selecyed", name);
        
        const url = `https://www.themealdb.com/api/json/v1/1/search.php?s=${name}`;
        
        const response: AxiosResponse<MealResponse> = yield call(axios.get , url);
        // console.log("selected",response.data.meals);
        yield put(showSearchedSuccess(response.data.meals?.[0]));
    } catch (error) {
        yield put(showSearchedFailure((error as any).message));
    }
}

export function* recipeSaga () {
    yield takeLatest(loadSuggestionsRequest.type, handleFetchSuggestion);
    yield takeLatest(searchMealRequest.type, handleFetchSearched);
    yield takeLatest(showSearchedRequest.type, handleFetchSelected);
}