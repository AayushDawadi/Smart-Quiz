import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import api from '../../services/api'
import toast from 'react-hot-toast'

export const fetchQuizzes = createAsyncThunk('quiz/fetchAll', async (params = {}, { rejectWithValue }) => {
  try {
    const query = new URLSearchParams(params).toString()
    const res = await api.get(`/quizzes?${query}`)
    return res.data.data
  } catch (err) { return rejectWithValue(err.response?.data?.message) }
})

export const fetchQuiz = createAsyncThunk('quiz/fetchOne', async (id, { rejectWithValue }) => {
  try {
    const res = await api.get(`/quizzes/${id}`)
    return res.data.data
  } catch (err) { return rejectWithValue(err.response?.data?.message) }
})

export const submitQuiz = createAsyncThunk('quiz/submit', async ({ id, data }, { rejectWithValue }) => {
  try {
    const res = await api.post(`/quizzes/${id}/submit`, data)
    return res.data.data
  } catch (err) {
    toast.error(err.response?.data?.message || 'Submission failed')
    return rejectWithValue(err.response?.data?.message)
  }
})

export const fetchCategories = createAsyncThunk('quiz/categories', async (_, { rejectWithValue }) => {
  try {
    const res = await api.get('/categories')
    return res.data.data
  } catch (err) { return rejectWithValue(err.response?.data?.message) }
})

const quizSlice = createSlice({
  name: 'quiz',
  initialState: {
    quizzes: [],
    currentQuiz: null,
    categories: [],
    submittedResult: null,
    loading: false,
    submitting: false,
    error: null,
  },
  reducers: {
    clearCurrentQuiz: (state) => { state.currentQuiz = null; state.submittedResult = null },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchQuizzes.pending, (state) => { state.loading = true })
      .addCase(fetchQuizzes.fulfilled, (state, a) => { state.loading = false; state.quizzes = a.payload })
      .addCase(fetchQuizzes.rejected, (state, a) => { state.loading = false; state.error = a.payload })

      .addCase(fetchQuiz.pending, (state) => { state.loading = true })
      .addCase(fetchQuiz.fulfilled, (state, a) => { state.loading = false; state.currentQuiz = a.payload })
      .addCase(fetchQuiz.rejected, (state, a) => { state.loading = false; state.error = a.payload })

      .addCase(submitQuiz.pending, (state) => { state.submitting = true })
      .addCase(submitQuiz.fulfilled, (state, a) => { state.submitting = false; state.submittedResult = a.payload })
      .addCase(submitQuiz.rejected, (state, a) => { state.submitting = false; state.error = a.payload })

      .addCase(fetchCategories.fulfilled, (state, a) => { state.categories = a.payload })
  },
})

export const { clearCurrentQuiz } = quizSlice.actions
export default quizSlice.reducer
