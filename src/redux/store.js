import { configureStore } from "@reduxjs/toolkit";
import counterReducers from './features/counterSlice';
import searchReducers from './features/searchSlice';
import collectionReducers from './features/collectionSlice';

export const store = configureStore({
    reducer: {
        counter: counterReducers,
        search: searchReducers,
        collection: collectionReducers
    }
})