import { Route, Routes } from 'react-router-dom'
import MainLayout from '../layout/MainLayout'
import HomePage from '../pages/HomePage'
import BooksPage from '../pages/BooksPage'
import BookDetailPage from '../pages/BookDetailPage'
import CartPage from '../pages/CartPage'
import AuthLayout from '../layout/AuthLayout'
import { Login, Register } from '../components/auth/Auth'
import { UnauthorizedPage } from '../pages/UnauthorizedPage'
import OrdersPage from '../pages/OrdersPage'
import { authService } from '../services/authService'
import ProtectedRoute from './ProtectedRoute'
import AdminDashboard from '../layout/AdminDashboard'
import ProfilePage from '../pages/ProfilePage'
import { useEffect } from 'react'
import CheckoutPage from '../pages/CheckoutPage'
import Success from '../components/checkout/Success'
import AllBooks from '../pages/admin/AllBooks'
import AllUsers from '../pages/admin/AllUsers'
import AllOrders from '../pages/admin/AllOrders'
import AdminProfile from '../pages/admin/AdminProfile'
import AdminIndex from '../pages/admin/AdminIndex'
import { useState } from 'react'
import Loader from '../components/common/Loader'

const AppRouter = () => {

  const [loading, setLoading] = useState(true)

  const isAuth = authService.isAuthenticated()
  const isAdmin = authService.isAdmin()

  // console.log(isAuth, isAdmin);
  
  useEffect(() => {
    const loadtimer = setTimeout(() => {
      setLoading(false)
    }, 1000)

    return () => {
      clearTimeout(loadtimer)
    }
  }, [])

  if(loading) {
    return <Loader />
  }

  return (
    <>
        <Routes>
            <Route element={ <MainLayout /> }>
                <Route path="/" element={ <HomePage /> } />
                <Route path="*" element={ <div>Not Found</div> } />
                <Route path='/books' element={ <BooksPage /> } />
                <Route path='/book/:id' element={ <BookDetailPage /> } />
                <Route path='/cart' element={ <CartPage isAuth={isAuth} /> } />
                <Route path='/orders' element={ <OrdersPage /> } />
                <Route path='/profile' element={ <ProfilePage /> } />
                <Route path='/checkout' element={ <CheckoutPage /> } />
                <Route path='/success' element={ <Success /> } />
            </Route>

            <Route element={ <AuthLayout /> }>
                <Route path='/login' element={ <Login /> } />
                <Route path='/register' element={ <Register /> } />
                <Route path='/unauthorized' element={ <UnauthorizedPage isAuth={isAuth} /> } />
            </Route>

            <Route element={ <ProtectedRoute isAdmin={isAdmin} isAuth={isAuth} /> }>
              <Route element={ <AdminDashboard isAdmin={isAdmin} /> }>
                <Route path='admin/index' element={ <AdminIndex /> } />
                <Route path='admin/users' element={ <AllUsers /> } />
                <Route path='admin/books' element={ <AllBooks /> } />
                <Route path='admin/orders' element={ <AllOrders /> } />
                <Route path='admin/profile' element={ <AdminProfile /> } />
              </Route>
            </Route>

        </Routes>
    </>
  )
}

export default AppRouter