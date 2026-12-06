import { Routes, Route } from 'react-router'
import LoginScreen from './Screens/LoginScreen'
import HomeScreen from './Screens/HomeScreen'
import ChatScreen from './Screens/ChatScreen'
import NotFoundScreen from './Screens/NotFoundScreen'

export default function App() {
  return (
    <Routes>
      <Route path='/' element={<LoginScreen />} />
      <Route path='/home' element={<HomeScreen />} />
      <Route path='/chat/:chat_id' element={<ChatScreen />} />
      <Route path='/*' element={<NotFoundScreen />} />
    </Routes>
  )
}