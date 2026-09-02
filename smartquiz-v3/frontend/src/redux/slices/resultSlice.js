import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import api from '../../services/api'

export const fetchMyResults = createAsyncThunk('result/fetchMy', async (_, { rejectWithValue }) => {
  try {
    const res = await api.get('/results')
    return res.data.data
  } catch (err) { return rejectWithValue(err.response?.data?.message) }
})

export const fetchResult = createAsyncThunk('result/fetchOne', async (id, { rejectWithValue }) => {
  try {
    const res = await api.get(`/results/${id}`)
    return res.data.data
  } catch (err) { return rejectWithValue(err.response?.data?.message) }
})

export const fetchAnalytics = createAsyncThunk('result/analytics', async (_, { rejectWithValue }) => {
  try {
    const res = await api.get('/results/analytics')
    return res.data.data
  } catch (err) { return rejectWithValue(err.response?.data?.message) }
})

export const fetchLeaderboard = createAsyncThunk('result/leaderboard', async (_, { rejectWithValue }) => {
  try {
    const res = await api.get('/leaderboard')
    return res.data.data
  } catch (err) { return rejectWithValue(err.response?.data?.message) }
})

export const fetchRecommendations = createAsyncThunk('result/recommendations', async (_, { rejectWithValue }) => {
  try {
    const res = await api.get('/recommendations')
    return res.data.data
  } catch (err) { return rejectWithValue(err.response?.data?.message) }
})

const resultSlice = createSlice({
  name: 'result',
  initialState: {
    results: [],
    currentResult: null,
    analytics: null,
    leaderboard: [],
    recommendations: null,
    loading: false,
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchMyResults.pending, (state) => { state.loading = true })
      .addCase(fetchMyResults.fulfilled, (state, a) => { state.loading = false; state.results = a.payload })
      .addCase(fetchMyResults.rejected, (state, a) => { state.loading = false; state.error = a.payload })

      .addCase(fetchResult.pending, (state) => { state.loading = true })
      .addCase(fetchResult.fulfilled, (state, a) => { state.loading = false; state.currentResult = a.payload })
      .addCase(fetchResult.rejected, (state, a) => { state.loading = false; state.error = a.payload })

      .addCase(fetchAnalytics.fulfilled, (state, a) => { state.analytics = a.payload })
      .addCase(fetchLeaderboard.fulfilled, (state, a) => { state.leaderboard = a.payload })
      .addCase(fetchRecommendations.fulfilled, (state, a) => { state.recommendations = a.payload })
  },
})

export default resultSlice.reducer
