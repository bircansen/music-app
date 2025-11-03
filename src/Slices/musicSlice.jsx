import { createAsyncThunk, createSlice } from '@reduxjs/toolkit'
import axios from 'axios'

const savedPlaylist = JSON.parse(localStorage.getItem('playlist')) || []
const savedCurrentSong = JSON.parse(localStorage.getItem('currentSong')) || null

const initialState = {
  playlist: savedPlaylist,       
  currentSong: savedCurrentSong,  
  isPlaying: false,
  currentIndex: 0,
  volume: 0.8,
  repeat: false,
  shuffle: false,
  loading: false
}

// 🔹 API'den şarkıları çek
export const getAllMusic = createAsyncThunk(
  'getAllMusic',
  async () => {
    const response = await axios.get(
  `https://api.jamendo.com/v3.0/tracks/?client_id=${import.meta.env.VITE_JAMENDO_CLIENT_ID}&format=json&limit=40`
)

    return response.data.results
  }
)

export const musicSlice = createSlice({
  name: 'music',
  initialState,
  reducers: {
   
    setCurrentSong: (state, action) => {
      state.currentSong = action.payload
      localStorage.setItem('currentSong', JSON.stringify(action.payload))
    },

    setPlaylist: (state, action) => {
      state.playlist = action.payload
      localStorage.setItem('playlist', JSON.stringify(action.payload))
    },

    setIsPlaying: (state, action) => {
      state.isPlaying = action.payload
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(getAllMusic.pending, (state) => {
        state.loading = true
      })
      .addCase(getAllMusic.fulfilled, (state, action) => {
        state.playlist = action.payload
        state.loading = false
       
        localStorage.setItem('playlist', JSON.stringify(action.payload))
      })
  },
})

export const { setCurrentSong, setPlaylist, setIsPlaying } = musicSlice.actions

export default musicSlice.reducer
