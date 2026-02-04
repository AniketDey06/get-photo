# Redux Toolkit

## Overview
Redux Toolkit is the official, opinionated, batteries-included toolset for efficient Redux development.

## Features
- **Simplified Store Setup** - `configureStore` combines `createStore`, middleware, and DevTools
- **Immutable Updates** - `createSlice` uses Immer for safe state mutations
- **Built-in Thunk Support** - `createAsyncThunk` for async logic
- **Entity Adapters** - Normalized state management with `createEntityAdapter`
- **DevTools Integration** - Redux DevTools debugging out of the box

## Installation
```bash
npm install @reduxjs/toolkit react-redux
```

## Quick Start
```javascript
import { createSlice, configureStore } from '@reduxjs/toolkit';

const counterSlice = createSlice({
    name: 'counter',
    initialState: 0,
    reducers: {
        increment: state => state + 1,
        decrement: state => state - 1,
    },
});

const store = configureStore({
    reducer: { counter: counterSlice.reducer },
});

export const { increment, decrement } = counterSlice.actions;
```

## Key APIs
- `configureStore` - Create a Redux store
- `createSlice` - Generate actions and reducers
- `createAsyncThunk` - Handle async operations
- `createEntityAdapter` - Manage normalized data

## Documentation
[Redux Toolkit Docs](https://redux-toolkit.js.org/)

## License
MIT