import { createSlice } from '@reduxjs/toolkit'

const initialState = {
    currentPhoto: null
}

export const slice = createSlice({
    name: 'gallerySlice',
    initialState,
    selectors: {
        selectCurrentPhoto: (state) => state.currentPhoto
    },
    reducers: {
        setCurrentPhoto(state, { payload }) {
            if (payload.id === 0) {
                state.currentPhoto = null
            } else {
                state.currentPhoto = payload
            }
        }
    }
})

export const { selectCurrentPhoto } = slice.selectors

export const { setCurrentPhoto } = slice.actions

export default slice.reducer

