import React from 'react';
import AppRoutes from './Routes/AppRoutes';
import Loading from './Components/Loading';
import Header from './Components/Header'

function App() {
  return (
    <>
    <Header/>
    <AppRoutes />     
    <Loading />
    </>
  );
}

export default App;
