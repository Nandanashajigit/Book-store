
import { Route, Routes } from 'react-router-dom'
import './App.css'
import Books from './user/pages/Books'
import Auth from './pages/Auth'
import Profile from './user/pages/Profile'
import View from './user/pages/View'
import Admindashboard from './admin/pages/Admindashboard'
import Adminresources from './admin/pages/Adminresources'
import Adminsettings from './admin/pages/Adminsettings'
import Pnf from './pages/Pnf'
import Contact from './user/pages/Contact'
import Home from './user/pages/Home'
import { useState, useEffect, useContext } from 'react'
import Preloader from './components/Preloader'
import PaymentSuccess from './user/pages/PaymentSuccess'
import PaymentError from './user/pages/PaymentError'
import { routerContext } from './contextAPI/AuthGuard'

function App() {

  const [isLoading, setIsloading] = useState(true)
  const {role}=useContext(routerContext)

  // Preloader timer
  useEffect(() => {
    const timer = setTimeout(() => {
      setIsloading(false)
    }, 3000)

    return () => clearTimeout(timer)
  }, [])

  return (
    <>
      <Routes>

        <Route
          path='/'
          element={isLoading ? <Preloader /> : <Home />}
        />

        <Route path='/contact' element={<Contact />} />

        <Route path='/books' element={<Books />} />

        <Route path='/login' element={<Auth />} />

        <Route path='/register' element={<Auth register />} />

        {/* User */}

       {role=="user" &&
       <>
       <Route path='/profile/:id' element={<Profile />} />

        <Route path='/books/:id' element={<View />} />

                <Route path='/payment-success' element={<PaymentSuccess />} />
                                <Route path='/payment-failed' element={<PaymentError />} />
                                </>}



        {/* Admin */}
          {role=="admin" &&
       <>

        <Route path='/admin' element={<Admindashboard />} />

        <Route path='/admin/resources' element={<Adminresources />} />

        <Route path='/admin/settings' element={<Adminsettings />} />
        </>}

        {/* Invalid URL */}

        <Route path='*' element={<Pnf />} />

      </Routes>
    </>
  )
}

export default App
