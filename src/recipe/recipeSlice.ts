import { createSlice } from "@reduxjs/toolkit";

const initialState = {
    loading: false,
    searchLoading: false,
    showLoading: false,
    error: null,
    filter: null,
    search: null,
    suggested: [],
    filtered: [],
    searched: [],
    showSearch: null,
}
export const recipeSlice = createSlice({
  name: "recipe",
  initialState,
  reducers: {
    loadSuggestionsRequest: (state) => {
      state.error = null;
      state.loading = true;
    },
    loadSuggestionsSuccess: (state, action) => {
      state.loading = false;
      state.suggested = action.payload;
      // console.log("suggested",state.suggested);
    },
    loadSuggestionsFailure: (state, action) => {
      state.loading = false;
      state.error = action.payload;
    },
    searchMealRequest: (state, action) => {
      state.searchLoading = true;
    },
    searchMealSuccess: (state, action) => {
      state.searchLoading = false;
      // console.log(action.payload);
      state.searched = action.payload;
    },
    searchMealFailure: (state, action) => {
      state.searchLoading = false;
      state.error = action.payload;
    },
    showSearchedRequest: (state, action) => {
      state.showLoading = true;
    },
    showSearchedSuccess: (state, action) => {
      state.showLoading = false;
      state.showSearch = action.payload;
    },
    showSearchedFailure: (state, action) => {
      state.showLoading = false;
      state.error = action.payload;
    },
    clearSearch: (state, action) => {
      state.showSearch = null;
    },
  },
});

export const {loadSuggestionsFailure, loadSuggestionsRequest, loadSuggestionsSuccess, searchMealFailure, searchMealRequest, searchMealSuccess, showSearchedFailure, showSearchedRequest, showSearchedSuccess, clearSearch} = recipeSlice.actions;

export default recipeSlice.reducer;