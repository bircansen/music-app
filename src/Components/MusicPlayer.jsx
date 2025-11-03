import React, { useRef, useState, useEffect } from 'react'
import { useParams } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import {
  Box,
  Typography,
  IconButton,
  Alert,
  Slider,
  Stack,
  Paper,
} from '@mui/material'
import CloseIcon from '@mui/icons-material/Close'
import {
  PlayArrowRounded,
  PauseRounded,
  FastRewindRounded,
  FastForwardRounded,
  VolumeDownRounded,
  VolumeUpRounded,
  Favorite,
  FavoriteBorder,
} from '@mui/icons-material'
import { addFavorite, removeFavorite } from '../Slices/favoritesSlice'
import { setCurrentSong } from '../Slices/musicSlice'

function MusicPlayer() {
  const dispatch = useDispatch()
  const { id } = useParams()
  const { playlist, currentSong } = useSelector((store) => store.musics)
  const { favorites } = useSelector((store) => store.favorites)
  const audioRef = useRef(null)

  const [track, setTrack] = useState(currentSong || null)
  const [isPlaying, setIsPlaying] = useState(false)
  const [paused, setPaused] = useState(true)
  const [position, setPosition] = useState(0)
  const [duration, setDuration] = useState(0)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    if (playlist && playlist.length > 0) {
      const found = playlist.find((item) => String(item.id) === String(id))
      if (found) {
        setTrack(found)
        dispatch(setCurrentSong(found))
      }
    }
  }, [playlist, id, dispatch])

  useEffect(() => {
    if (!track && currentSong) setTrack(currentSong)
  }, [currentSong, track])

  useEffect(() => {
    if (!audioRef.current) return
    const audio = audioRef.current
    const updateTime = () => setPosition(audio.currentTime)
    const setDur = () => setDuration(audio.duration)

    audio.addEventListener('timeupdate', updateTime)
    audio.addEventListener('loadedmetadata', setDur)

    return () => {
      audio.removeEventListener('timeupdate', updateTime)
      audio.removeEventListener('loadedmetadata', setDur)
    }
  }, [audioRef])

  const isFavorite = track && favorites.some((t) => t.id === track.id)
  const handleFavoriteClick = () => {
    if (!track) return setOpen(true)
    if (isFavorite) dispatch(removeFavorite(track))
    else dispatch(addFavorite(track))
    setOpen(true)
  }

  const handlePlayPause = () => {
    if (!audioRef.current) return
    if (isPlaying) {
      audioRef.current.pause()
      setIsPlaying(false)
      setPaused(true)
    } else {
      audioRef.current.play()
      setIsPlaying(true)
      setPaused(false)
    }
  }

  const handleSliderChange = (_, value) => {
    if (!audioRef.current) return
    audioRef.current.currentTime = value
    setPosition(value)
  }

  const formatDuration = (sec) => {
    if (!sec || isNaN(sec)) return '0:00'
    const minutes = Math.floor(sec / 60)
    const seconds = Math.floor(sec % 60)
    return `${minutes}:${seconds < 10 ? '0' : ''}${seconds}`
  }

  if (!track)
    return (
      <div style={{ textAlign: 'center', padding: '50px' }}>
        Şarkı bulunamadı...
      </div>
    )

  return (
    <Paper
      elevation={6}
      sx={{
        width: { xs: '95%', sm: 500, md: 600 },
        margin: { xs: '20px auto', sm: '40px auto' },
        p: { xs: 2, sm: 3 },
        borderRadius: 4,
        backgroundColor: (theme) =>
          theme.palette.mode === 'dark' ? '#121212' : '#f9f9f9',
      }}
    >

      <Box
        sx={{
          display: 'flex',
          flexDirection: { xs: 'column', sm: 'row' },
          alignItems: { xs: 'center', sm: 'flex-start' },
          mb: 2,
        }}
      >
        <Box sx={{ width: { xs: 180, sm: 120 }, height: { xs: 180, sm: 120 }, mr: { xs: 0, sm: 2 }, mb: { xs: 2, sm: 0 } }}>
          <img
            src={track.album_image}
            alt={track.name}
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              borderRadius: 8,
            }}
          />
        </Box>
        <Box sx={{ minWidth: 0, textAlign: { xs: 'center', sm: 'left' } }}>
          <Typography variant="caption" sx={{ color: 'text.secondary' }}>
            {track.artist_name}
          </Typography>
          <Typography noWrap fontWeight="bold" fontSize="1.1rem">
            {track.name}
          </Typography>
        </Box>
      </Box>

      <Slider
        aria-label="time-indicator"
        size="small"
        value={position}
        min={0}
        step={1}
        max={duration || 0}
        onChange={handleSliderChange}
        sx={{
          mb: 1,
          color: (theme) =>
            theme.palette.mode === 'dark' ? '#1db954' : '#555',
          '& .MuiSlider-rail': { opacity: 0.28, backgroundColor: '#999' },
          '& .MuiSlider-thumb': { width: { xs: 12, sm: 10 }, height: { xs: 12, sm: 10 } },
        }}
      />
      <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
        <Typography variant="caption">{formatDuration(position)}</Typography>
        <Typography variant="caption">
          -{formatDuration(duration - position)}
        </Typography>
      </Box>

      <Box
        sx={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: { xs: 1, sm: 2 },
          flexWrap: 'wrap',
          mb: 2,
        }}
      >
        <IconButton aria-label="previous song">
          <FastRewindRounded fontSize="large" />
        </IconButton>
        <IconButton
          aria-label={paused ? 'play' : 'pause'}
          onClick={handlePlayPause}
        >
          {paused ? (
            <PlayArrowRounded sx={{ fontSize: { xs: '2.5rem', sm: '3rem' }, color: '#313432ff' }} />
          ) : (
            <PauseRounded sx={{ fontSize: { xs: '2.5rem', sm: '3rem' }, color: '#313432ff' }} />
          )}
        </IconButton>
        <IconButton aria-label="next song">
          <FastForwardRounded fontSize="large" />
        </IconButton>
      </Box>

      <Stack
        direction={{ xs: 'column', sm: 'row' }}
        spacing={2}
        alignItems="center"
        sx={{ mb: 2 }}
      >
        <VolumeDownRounded />
        <Slider
          aria-label="Volume"
          defaultValue={30}
          onChange={(_, value) => {
            if (audioRef.current) audioRef.current.volume = value / 100
          }}
          sx={{
            color: (theme) =>
              theme.palette.mode === 'dark' ? '#313432ff' : '#666',
            '& .MuiSlider-rail': { opacity: 0.3, backgroundColor: '#aaa' },
          }}
        />
        <VolumeUpRounded />
      </Stack>

      <Box sx={{ display: 'flex', justifyContent: 'center', mb: 2 }}>
        <IconButton
          onClick={handleFavoriteClick}
          color={isFavorite ? 'error' : 'default'}
        >
          {isFavorite ? (
            <Favorite fontSize="large" />
          ) : (
            <FavoriteBorder fontSize="large" />
          )}
        </IconButton>
      </Box>

      <audio ref={audioRef} src={track.audio} />

      {open && (
        <Box
          sx={{
            position: 'fixed',
            top: 80,
            right: 16,
            zIndex: 9999,
            width: { xs: 250, sm: 300 },
          }}
        >
          <Alert
            action={
              <IconButton
                aria-label="close"
                color="inherit"
                size="small"
                onClick={() => setOpen(false)}
              >
                <CloseIcon fontSize="inherit" />
              </IconButton>
            }
            severity="success"
          >
            {isFavorite ? 'Favorilere eklendi!' : 'Favorilerden çıkarıldı!'}
          </Alert>
        </Box>
      )}
    </Paper>
  )
}

export default MusicPlayer
