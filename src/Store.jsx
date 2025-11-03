import { configureStore } from '@reduxjs/toolkit'
import musicReducer from './Slices/musicSlice'
import favoritesReducer from './Slices/favoritesSlice'

export const store = configureStore({
  reducer: {
    musics: musicReducer,
    favorites: favoritesReducer
  },
})