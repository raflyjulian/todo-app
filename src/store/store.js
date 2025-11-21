import { applyMiddleware, createStore } from "redux";
import createSagaMiddleware from 'redux-saga';
import todoReducer from "./reducers";
import { watchFetchTime } from "./sagas";

const sagaMiddleware = createSagaMiddleware();

const store = createStore(todoReducer, applyMiddleware(sagaMiddleware));

sagaMiddleware.run(watchFetchTime);

export default store;