import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import Grid from '@mui/material/Grid';
import PlaylistComp from '../Components/PlaylistComp';
import { getAllMusic } from '../Slices/musicSlice';

function DisplayPlaylist() {
  const dispatch = useDispatch();
  const { playlist } = useSelector((store) => store.musics);

  useEffect(() => {
    dispatch(getAllMusic());
  }, [dispatch]);

  return (
    <Grid
      container
      spacing={3}
      padding={3}
      justifyContent="center"
      alignItems="stretch"
      sx={{
        maxWidth: '1200px',
        margin: '0 auto',
        backgroundColor: '#f9f9f9',
        borderRadius: 3,
        paddingY: 4,
}}

    
    >
      {playlist &&
        playlist.map((item) => (
          <Grid
            item
            xs={12}  // Mobilde tek sütun
            sm={6}   // Tablet ekranında 2 sütun
            md={4}   // Laptopta 3 sütun
            lg={3}   // Büyük ekranda 4 sütun
            key={item.id}
            display="flex"
            justifyContent="center"
          >
            <PlaylistComp {...item} />
          </Grid>
        ))}
    </Grid>
  );
}

export default DisplayPlaylist;
