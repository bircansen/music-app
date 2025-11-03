import React from 'react';
import { Routes, Route } from 'react-router-dom';
import DisplayPlaylist from '../Pages/DisplayPlaylist';
import MusicPlayer from '../Components/MusicPlayer';
import DisplayFavorites from '../Pages/DisplayFavorites';

function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<DisplayPlaylist />} />
      <Route path='/music-details/:id' element={<MusicPlayer/>}/>
      <Route path="/favorites" element={<DisplayFavorites/>} />
    </Routes>
  );
}

export default AppRoutes;
