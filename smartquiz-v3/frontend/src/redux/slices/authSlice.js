import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import api from '../../services/api'
import toast from 'react-hot-toast'

const token = localStorage.getItem('smartquiz_token')

export const register = createAsyncThunk('auth/register', async (data, { rejectWithValue }) => {
  try {
    const res = await api.post('/auth/register', data)
    localStorage.setItem('smartquiz_token', res.data.data.token)
    toast.success('Account created successfully! 🎉')
    return res.data.data
  } catch (err) {
    toast.error(err.response?.data?.message || 'Registration failed')
    return rejectWithValue(err.response?.data?.message)
  }
})

export const login = createAsyncThunk('auth/login', async (data, { rejectWithValue }) => {
  try {
    const res = await api.post('/auth/login', data)
    localStorage.setItem('smartquiz_token', res.data.data.token)
    toast.success(`Welcome back, ${res.data.data.fullName}! 👋`)
    return res.data.data
  } catch (err) {
    toast.error(err.response?.data?.message || 'Login failed')
    return rejectWithValue(err.response?.data?.message)
  }
})

export const getMe = createAsyncThunk('auth/getMe', async (_, { rejectWithValue }) => {
  try {
    const res = await api.get('/auth/me')
    return res.data.data
  } catch (err) {
    localStorage.removeItem('smartquiz_token')
    return rejectWithValue(err.response?.data?.message)
  }
})

export const updateProfile = createAsyncThunk('auth/updateProfile', async (data, { rejectWithValue }) => {
  try {
    const res = await api.put('/auth/profile', data)
    toast.success('Profile updated!')
    return res.data.data
  } catch (err) {
    toast.error(err.response?.data?.message || 'Update failed')
    return rejectWithValue(err.response?.data?.message)
  }
})

export const changePassword = createAsyncThunk('auth/changePassword', async (data, { rejectWithValue }) => {
  try {
    await api.put('/auth/change-password', data)
    toast.success('Password changed successfully!')
    return true
  } catch (err) {
    toast.error(err.response?.data?.message || 'Password change failed')
    return rejectWithValue(err.response?.data?.message)
  }
})

const authSlice = createSlice({
  name: 'auth',
  initialState: {
    user: null,
    token: token || null,
    loading: false,
    error: null,
  },
  reducers: {
    logout: (state) => {
      state.user = null
      state.token = null
      localStorage.removeItem('smartquiz_token')
      toast.success('Logged out successfully')
    },
    clearError: (state) => { state.error = null },
  },
  extraReducers: (builder) => {
    const handlePending = (state) => { state.loading = true; state.error = null }
    const handleRejected = (state, action) => { state.loading = false; state.error = action.payload }

    builder
      .addCase(register.pending, handlePending)
      .addCase(register.fulfilled, (state, action) => {
        state.loading = false; state.user = action.payload; state.token = action.payload.token
      })
      .addCase(register.rejected, handleRejected)

      .addCase(login.pending, handlePending)
      .addCase(login.fulfilled, (state, action) => {
        state.loading = false; state.user = action.payload; state.token = action.payload.token
      })
      .addCase(login.rejected, handleRejected)

      .addCase(getMe.fulfilled, (state, action) => { state.user = action.payload })
      .addCase(getMe.rejected, (state) => { state.user = null; state.token = null })

      .addCase(updateProfile.fulfilled, (state, action) => {
        state.loading = false; state.user = action.payload
      })
      .addCase(updateProfile.pending, handlePending)
      .addCase(updateProfile.rejected, handleRejected)

      .addCase(changePassword.pending, handlePending)
      .addCase(changePassword.fulfilled, (state) => { state.loading = false })
      .addCase(changePassword.rejected, handleRejected)
  },
})

export const { logout, clearError } = authSlice.actions
export default authSlice.reducer
