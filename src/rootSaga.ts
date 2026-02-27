import { all, fork } from "redux-saga/effects";
import { recipeSaga } from "./recipe/recipeSaga";
import { filterSaga } from "./filter/filterSaga";


export default function* rootSaga() {
    yield all([fork(recipeSaga), fork(filterSaga)]);
}