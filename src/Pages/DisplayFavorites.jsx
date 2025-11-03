import React from 'react';
import { useSelector } from 'react-redux';
import FavoritesComp from '../Components/FavoritesComp';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';

function DisplayFavorites() {
  const { favorites } = useSelector((store) => store.favorites);

  return (
    <Box sx={{ maxWidth: 600, margin: '0 auto', p: 3 }}>
      <Typography variant="h5" sx={{ mb: 3, textAlign: 'center' }}>
        Favori Şarkılar
      </Typography>

      {favorites && favorites.length > 0 ? (
        favorites.map((track) => <FavoritesComp key={track.id} {...track} />)
      ) : (
        <Typography sx={{ textAlign: 'center', mt: 5 }}>
          Favori şarkı bulunamadı.
        </Typography>
      )}
    </Box>
  );
}

export default DisplayFavorites;
