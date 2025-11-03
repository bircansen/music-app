import React, { useState } from 'react'
import TextField from '@mui/material/TextField'
import Autocomplete from '@mui/material/Autocomplete'
import FavoriteIcon from '@mui/icons-material/Favorite'
import HomeIcon from '@mui/icons-material/Home'
import IconButton from '@mui/material/IconButton'
import { useSelector } from 'react-redux'
import { useNavigate } from 'react-router-dom'
import { Box } from '@mui/material'

function Header() {
  const { playlist } = useSelector((store) => store.musics)
  const navigate = useNavigate()
  const [inputValue, setInputValue] = useState('')
  const [selectedValue, setSelectedValue] = useState(null)

  return (
    <Box
      sx={{
        display: 'flex',
        flexDirection: { xs: 'column', sm: 'row' },
        alignItems: 'center',
        justifyContent: 'space-between',
        p: { xs: 1, sm: 2 },
        gap: { xs: 1, sm: 0 },
        backgroundColor: '#f5f5f5',
        width: '100%',
      }}
    >
      <Autocomplete
        disablePortal
        options={playlist}
        getOptionLabel={(option) => option.name}
        sx={{ width: { xs: '100%', sm: 300 } }}
        value={selectedValue}
        inputValue={inputValue}
        onInputChange={(event, newInputValue) => {
          setInputValue(newInputValue)
        }}
        onChange={(event, newValue) => {
          setSelectedValue(newValue)
          if (newValue) navigate(`/music-details/${newValue.id}`)
        }}
        renderInput={(params) => <TextField {...params} label="Musics" size="small" />}
      />

      <Box
        sx={{
          display: 'flex',
          gap: { xs: 1, sm: 2 },
          mt: { xs: 1, sm: 0 },
          justifyContent: { xs: 'center', sm: 'flex-end' },
          width: { xs: '100%', sm: 'auto' },
        }}
      >
        <IconButton onClick={() => navigate('/favorites')} color="error">
          <FavoriteIcon />
        </IconButton>
        <IconButton onClick={() => navigate('/')} color="primary">
          <HomeIcon />
        </IconButton>
      </Box>
    </Box>
  )
}

export default Header
