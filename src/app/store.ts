import { configureStore } from '@reduxjs/toolkit'
import extractionReducer from '../features/extraction/extractionSlice'

export const store = configureStore({
  reducer: {
    extraction: extractionReducer,
  },
})

export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch