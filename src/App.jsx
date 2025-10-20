import { Route, Routes } from 'react-router-dom'
import './App.css'
import LandingPage from './Pages/LandingPage'
import Form from './Pages/Form'
import History from './Pages/History'
import PageNotFound from './Pages/PageNotFound'
import Header from './Components/Header'

import Likedcontact from './Pages/Likedcontact'
import Footer from './Components/Footer'


function App() {

  return (
    <>
      <Header />
      <Routes>
        <Route path='/' element={<LandingPage />} />
        <Route path='/form' element={<Form />} />
        <Route path='/liked' element={<Likedcontact/>}/>
        <Route path='/history' element={<History />} />
        <Route path='/*' element={<PageNotFound />} />
      </Routes>
      <Footer/>
    </>
  )
}

export default App
