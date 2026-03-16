import { configureStore } from '@reduxjs/toolkit'
import mainReducer from './slice'

export const store = configureStore({
    reducer: {
        gallerySlice: mainReducer
    }
})

export type RootState = ReturnType<typeof store.getState>

export type AppDispatch = typeof store.dispatch

