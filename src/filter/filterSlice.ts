import { createSlice } from "@reduxjs/toolkit";

const initialState = {
    filterOptionArea: null,
    filterOptionIngredients: [],
    filterOptionCategory: null,
    searchType: 'null',
    showFiltered: null,
    loading: false,
    error: null,
}

export const filterSlice = createSlice({
    name: 'filter',
    initialState,
    reducers: {
        
        filterRequest: (state) => {
            state.loading = true;
        },
        filterSuccess: (state, action) => {
            state.loading = false;
            state.filterOptionArea = action.payload.area;
            state.filterOptionCategory = action.payload.category;
            state.filterOptionIngredients = action.payload.ingredients;
        },
        filterFailure: (state, action) => {
            state.loading = false;
            state.error = action.payload;
            
        },
        fetchFilterRequest: (state) => {
            state.loading = true;
        },
        fetchFilterSuccess: (state, action) => {
            state.loading = false;
            state.showFiltered = action.payload;
        },
        fetchFilterFailure: (state, action) => {
            state.loading = false;
            state.error = action.payload;
        },
        clearSearch: (state) => {
            state.showFiltered = null;
        }
    }
})

export const {clearSearch,filterFailure,filterRequest, filterSuccess, fetchFilterFailure, fetchFilterRequest,fetchFilterSuccess } = filterSlice.actions;


export default filterSlice.reducer;