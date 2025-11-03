import { createSlice } from '@reduxjs/toolkit'

const getFromLocalStorage = () => {
  const favorites = localStorage.getItem("favorites")
  return favorites ? JSON.parse(favorites) : []
}

const writeToLocalStorage = (data) => {
  localStorage.setItem("favorites", JSON.stringify(data))
}

const initialState = {
  favorites: getFromLocalStorage(),
}

export const favoritesSlice = createSlice({
  name: 'favorites',
  initialState,
  reducers: {
    addFavorite: (state, action) => {
      const exists = state.favorites.find(track => track.id === action.payload.id)
      if (!exists) {
        state.favorites.push(action.payload)
        writeToLocalStorage(state.favorites)
      }
    },

    removeFavorite: (state, action) => {
      state.favorites = state.favorites.filter(track => track.id !== action.payload.id)
      writeToLocalStorage(state.favorites)
    },

    getFavorites: (state) => {
      state.favorites = getFromLocalStorage()
    },
  },
})

export const { addFavorite, removeFavorite, getFavorites } = favoritesSlice.actions
export default favoritesSlice.reducer

