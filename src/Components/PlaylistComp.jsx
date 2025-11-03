import React from 'react';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import CardActionArea from '@mui/material/CardActionArea';
import CardActions from '@mui/material/CardActions';
import IconButton from '@mui/material/IconButton';
import { useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { addFavorite, removeFavorite } from '../Slices/favoritesSlice';
import { Favorite, FavoriteBorder } from '@mui/icons-material';

function PlaylistComp({ id, name, artist_name, album_image }) {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const favorites = useSelector((store) => store.favorites.favorites);

  const isFavorite = favorites.some((track) => track.id === id);

  const handleFavoriteClick = () => {
    const trackData = { id, name, artist_name, album_image };
    if (isFavorite) {
      dispatch(removeFavorite(trackData));
    } else {
      dispatch(addFavorite(trackData));
    }
  };

  return (
    <Card
      sx={{
        width: 280,
        height: 360,
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        borderRadius: 3,
        boxShadow: 3,
        transition: 'transform 0.3s ease, box-shadow 0.3s ease',
        '&:hover': {
          transform: 'scale(1.03)',
          boxShadow: 6,
        },
      }}
    >
      <CardActionArea
        sx={{
          flexGrow: 1,
          display: 'flex',
          flexDirection: 'column',
        }}
      >
        <CardMedia
          component="img"
          height="160"
          image={album_image}
          alt={name}
          sx={{
            objectFit: 'cover',
            width: '100%',
          }}
        />
        <CardContent
          sx={{
            textAlign: 'center',
            flexGrow: 1,
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            padding: 2,
          }}
        >
          <Typography
            variant="subtitle1"
            sx={{
              fontWeight: 600,
              marginBottom: '5px',
              wordWrap: 'break-word',
              whiteSpace: 'normal',
            }}
          >
            {name}
          </Typography>
          <Typography variant="body2" color="text.secondary">
            {artist_name}
          </Typography>
        </CardContent>
      </CardActionArea>
      <CardActions sx={{ justifyContent: 'space-between', padding: '0 16px 8px 16px' }}>
        <Button
          size="small"
          variant="outlined"
          color="primary"
          onClick={() => navigate(`/music-details/${id}`)}
          sx={{
            textTransform: 'none',
            borderRadius: 2,
          }}
        >
          ŞARKIYA GİT
        </Button>
        <IconButton onClick={handleFavoriteClick} color={isFavorite ? 'error' : 'default'}>
          {isFavorite ? <Favorite /> : <FavoriteBorder />}
        </IconButton>
      </CardActions>
    </Card>
  );
}

export default PlaylistComp;
