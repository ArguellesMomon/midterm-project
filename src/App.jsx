import React from 'react'
import { Routes, Route } from 'react-router-dom'
import Header from './components/Header'
import Home from './pages/Home'
import SpaceDetail from './pages/SpaceDetail'
import Dashboard from './pages/Dashboard'
import Login from './pages/Login'
import NotFound from './pages/NotFound'
import ProtectedRoute from './components/ProtectedRoute'


export default function App(){
return (
<div>
<Header />
<Routes>
<Route path="/" element={<Home />} />
<Route path="/space/:spaceId" element={<SpaceDetail />} />
<Route path="/login" element={<Login />} />
<Route path="/dashboard/my-bookings" element={<ProtectedRoute><Dashboard/></ProtectedRoute>} />
<Route path="*" element={<NotFound />} />
</Routes>
</div>
)
}