import { configureStore } from '@reduxjs/toolkit'
import authReducer from './slices/authSlice'
import quizReducer from './slices/quizSlice'
import resultReducer from './slices/resultSlice'

export const store = configureStore({
  reducer: {
    auth: authReducer,
    quiz: quizReducer,
    result: resultReducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({ serializableCheck: false }),
})
