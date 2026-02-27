import { configureStore } from "@reduxjs/toolkit";
import themeReducer from './theme/themeSlice'
import recipeReducer from './recipe/recipeSlice';
import filterReducer from './filter/filterSlice';
import createSagaMiddleware from 'redux-saga';
import rootSaga from "./rootSaga";


const sagaMiddleware = createSagaMiddleware();
export const store = configureStore({
    reducer: {
        theme: themeReducer,
        recipe: recipeReducer,
        filter: filterReducer,
    },
    middleware: (getDefaultMiddleware) => 
        getDefaultMiddleware({ thunk: false, serializableCheck: false}).concat(sagaMiddleware),
})
sagaMiddleware.run(rootSaga);

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;