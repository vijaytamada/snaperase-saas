import './App.css'
import Navbar from './components/Navbar'
import HomePage from './pages/HomePage'
import Footer from './components/Footer'
import { Toaster } from 'react-hot-toast'
import { Route, Routes } from 'react-router'
import UserSyncHandler from './components/UserSyncHandler'
import { SignedIn, SignedOut, RedirectToSignIn } from '@clerk/clerk-react'
import Result from './components/Result'
import Orders from './components/Orders'

function App() {
  return (
    <>
      <UserSyncHandler />
      <Navbar />
      <Toaster />
      
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/result" element={
          <>
            <SignedIn>
              <Result />
            </SignedIn>
            <SignedOut>
              <RedirectToSignIn />
            </SignedOut>
          </>
        } />
        <Route path="/orders" element={
          <>
            <SignedIn>
              <Orders />
            </SignedIn>
            <SignedOut>
              <RedirectToSignIn />
            </SignedOut>
          </>
        } />
      </Routes>
      <Footer />
    </>
  )
}

export default App;
