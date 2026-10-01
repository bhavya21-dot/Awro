import {
  applyMiddleware,
  combineReducers,
  configureStore,
} from '@reduxjs/toolkit';
import createSagaMiddleware from 'redux-saga';
import rootSaga from './Saga/rootSaga';
import { persistReducer } from 'redux-persist';
import { reduxStorage } from './Storage';
import appReducer from './Slices';
import persistStore from 'redux-persist/es/persistStore';
import { api } from './API/productApi';

const reducers = persistReducer(
  {
    key: 'root',
    storage: reduxStorage,
    timeout: null,
    whitelist: ['auth', 'product'],
  },
  appReducer,
);

const sagaMiddleware = createSagaMiddleware();
const middleware = [];
const enhancers = [];

middleware.push(sagaMiddleware);
enhancers.push(applyMiddleware(...middleware));

export const store = configureStore({
  reducer: reducers,
  middleware: getDefaultMiddleware =>
    getDefaultMiddleware({
      serializableCheck: false,
      immutableCheck: false,
    }).concat(sagaMiddleware, api.middleware),
  enhancers: getDefaultEnhancers => {
    return getDefaultEnhancers().concat(enhancers);
  },
});
export const persistor = persistStore(store);
//persistor.purge();
sagaMiddleware.run(rootSaga);
