import { createSlice } from "@reduxjs/toolkit";

export const counterSlice = createSlice({
    name: 'Counter',
    initialState: {
        value: 0
    },
    reducers: {
        reset: (state) => {
            state.value = 0
        },
        increment: (state) => {
            state.value += 1
        },
        decrement: (state) => {
            state.value -= 1
        },
        incrementbyAmaount: (state, actions) => {
            state.value += actions.payload
        },
    }
})

export const {
    reset,
    increment,
    decrement,
    incrementbyAmaount
} = counterSlice.actions

export default counterSlice.reducer