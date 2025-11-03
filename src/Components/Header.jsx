import React, { useState } from 'react'
import TextField from '@mui/material/TextField'
import Autocomplete from '@mui/material/Autocomplete'
import FavoriteIcon from '@mui/icons-material/Favorite'
import HomeIcon from '@mui/icons-material/Home'
import IconButton from '@mui/material/IconButton'
import { useSelector } from 'react-redux'
import { useNavigate } from 'react-router-dom'

function Header() {
  const { playlist } = useSelector((store) => store.musics)
  const navigate = useNavigate()
  const [inputValue, setInputValue] = useState('')
  const [selectedValue, setSelectedValue] = useState(null)

  return (
    <div
      style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: '10px 20px',
        backgroundColor: '#f5f5f5',
      }}
    >
      <Autocomplete
        disablePortal
        options={playlist}
        getOptionLabel={(option) => option.name}
        sx={{ width: 300 }}
        value={selectedValue}
        inputValue={inputValue}
        onInputChange={(event, newInputValue) => {
          setInputValue(newInputValue)
        }}
        onChange={(event, newValue) => {
          setSelectedValue(newValue)
          if (newValue) navigate(`/music-details/${newValue.id}`)
        }}
        renderInput={(params) => <TextField {...params} label="Musics" />}
      />
      <div style={{ display: 'flex', gap: '10px' }}>
        <IconButton onClick={() => navigate('/favorites')} color="error">
          <FavoriteIcon />
        </IconButton>
        <IconButton onClick={() => navigate('/')} color="primary">
          <HomeIcon />
        </IconButton>
      </div>
    </div>
  )
}

export default Header

