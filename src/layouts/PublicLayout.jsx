import { Outlet } from 'react-router-dom'
import Navbar from '../components/navigation/Navbar'
import Footer from '../components/navigation/Footer'
import Toast from '../components/common/Toast'

export default function PublicLayout() {
  return (
    <div className="min-h-screen bg-cloud">
      <Navbar />
      <main><Outlet /></main>
      <Footer />
      <Toast />
    </div>
  )
}
