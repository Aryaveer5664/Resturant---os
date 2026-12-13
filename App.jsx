import { useEffect } from 'react'
import DashboardPage from './components/DashboardPage.jsx'
import DemoBanner from './components/DemoBanner.jsx'
import Landing from './components/Landing.jsx'
import LockModal from './components/LockModal.jsx'
import LoginModal from './components/LoginModal.jsx'
import SettingsPage from './components/SettingsPage.jsx'
import Sidebar from './components/Sidebar.jsx'
import TablesPage from './components/TablesPage.jsx'
import Toast from './components/Toast.jsx'
import Topbar from './components/Topbar.jsx'

export default function App() {
  useEffect(() => {
    // Starts the Restaurant OS logic once the markup above is on the page.
    import('./app/legacy.js')
  }, [])
  return (
    <>
      <DemoBanner />
      <Landing />
      <LoginModal />
      <LockModal />
      <div id="app">
        <Sidebar />
        <main className="main">
          <Topbar />
          <DashboardPage />
          <TablesPage />
          <SettingsPage />
        </main>
      </div>
      <Toast />
    </>
  )
}
