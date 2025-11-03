import React from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { useNavigate } from 'react-router-dom'
import Box from '@mui/material/Box'
import Typography from '@mui/material/Typography'
import { addFavorite, removeFavorite } from '../Slices/favoritesSlice'

function FavoritesComp({ id, name, artist_name, album_image }) {
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const favorites = useSelector((store) => store.favorites.favorites)

  const isFavorite = favorites.some((track) => track.id === id)

  const handleFavoriteClick = () => {
    if (isFavorite) {
      dispatch(removeFavorite({ id }))
    } else {
      dispatch(addFavorite({ id, name, artist_name, album_image }))
    }
  }

  const handleGoToTrack = () => {
    navigate(`/music-details/${id}`) 
  }

  return (
    <Box
      sx={{
        display: 'flex',
        alignItems: 'center',
        mb: 2,
        p: 1,
        border: '1px solid #ccc',
        borderRadius: 2,
        gap: 2,
      }}
    >
      <Box
        sx={{
          width: 60,
          height: 60,
          cursor: 'pointer',
        }}
        onClick={handleGoToTrack}
      >
        <img
          src={album_image}
          alt={name}
          style={{ width: '100%', height: '100%', objectFit: 'cover', borderRadius: 4 }}
        />
      </Box>
      <Box sx={{ flex: 1, minWidth: 0 }}>
        <Typography noWrap fontWeight="bold">
          {name}
        </Typography>
        <Typography variant="caption" noWrap sx={{ color: 'text.secondary' }}>
          {artist_name}
        </Typography>
      </Box>
      <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1, alignItems: 'center' }}>  
        <Typography
          sx={{
            fontSize: '1.8rem',
            cursor: 'pointer',
            userSelect: 'none',
          }}
          onClick={handleFavoriteClick}
        >
          {isFavorite ? '❤️' : '🤍'}
        </Typography>

        <Typography
          sx={{
            fontSize: '1.8rem',
            cursor: 'pointer',
            userSelect: 'none',
          }}
          onClick={handleGoToTrack}
        >
          🎧
        </Typography>
      </Box>
    </Box>
  )
}

export default FavoritesComp


