import { call, put, takeEvery } from "redux-saga/effects";
import axios from "axios";
import { FETCH_TIME_REQUEST, fetchTimeFailure, fetchTimeSuccess } from "./actions";

function* fetchTimeSaga(){
  try{
    const response = yield call(axios.get, 'https://timeapi.io/api/Time/current/zone?timeZone=Asia/Jakarta');
    const time = response.data.dateTime;
    yield put(fetchTimeSuccess(time));
  }catch (error){
    yield put(fetchTimeFailure(error.message))
  }
}

export function* watchFetchTime() {
  yield takeEvery(FETCH_TIME_REQUEST, fetchTimeSaga);
}