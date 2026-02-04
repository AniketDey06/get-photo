import { createSlice } from "@reduxjs/toolkit";
import { toast, Slide } from "react-toastify";

const initialState = {
    items: JSON.parse(localStorage.getItem('collection')) || []
}

const collectionSlice = createSlice({
    name: 'collection',
    initialState,
    reducers: {
        addCollection: (state, action) => {
            const alreadyExists = state.items.find(
                item => item.id == action.payload.id
            )
            if (!alreadyExists) {
                state.items.push(action.payload);
                localStorage.setItem('collection', JSON.stringify(state.items))
            }
        },
        removeCollection: (state, action) => {
            state.items = state.items.filter(
                item => item.id !== action.payload
            )
            console.log(state.items);
            
            localStorage.setItem('collection', JSON.stringify(state.items))
        },
        clearCollection: (state, action) => {
            state.items = []
            localStorage.removeItem('collection')
        },
        addedTost: () => {
            // toast('Added to Collection')
            toast.success('Added to Collection', {
                position: "bottom-right",
                autoClose: 3000,
                hideProgressBar: true,
                closeOnClick: false,
                pauseOnHover: true,
                draggable: true,
                progress: 0,
                theme: "dark",
                transition: Slide,
            });
        },
        removeTost: () => {
            // toast('Added to Collection')
            toast.error('Remove from Collection', {
                position: "bottom-right",
                autoClose: 3000,
                hideProgressBar: true,
                closeOnClick: false,
                pauseOnHover: true,
                draggable: true,
                progress: 0,
                theme: "dark",
                transition: Slide,
            });
        }
    }
})

export const {
    addCollection,
    removeCollection,
    clearCollection,
    addedTost,
    removeTost,
} = collectionSlice.actions

export default collectionSlice.reducer