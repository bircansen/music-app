import React from 'react'
import { useSelector } from 'react-redux'
import {store} from '../Store'
import Backdrop from '@mui/material/Backdrop';
import CircularProgress from '@mui/material/CircularProgress';

function Loading() {
  const {loading} = useSelector((store)=>store.musics)
  return (
    <div>
      <Backdrop
  sx={(theme) => ({ color: '#fff', zIndex: theme.zIndex.drawer + 1 })}
  open={loading}
>
  <CircularProgress color="inherit" />
</Backdrop>
    </div>
  )
}

export default Loading