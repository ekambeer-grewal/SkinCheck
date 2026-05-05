import { useState } from 'react'
import SplashPage from './pages/SplashPage'
import MainPage from './pages/MainPage'
import DisclaimerModal from './components/DisclaimerModal'

export default function App() {
  // 'splash' | 'transitioning' | 'main'
  const [phase, setPhase] = useState('splash')
  const [modalVisible, setModalVisible] = useState(false)

  function handleStart() {
    setPhase('transitioning')
    // After transition completes, show the modal
    setTimeout(() => {
      setPhase('main')
      setTimeout(() => setModalVisible(true), 100)
    }, 950)
  }

  function handleDismissModal() {
    setModalVisible(false)
  }

  return (
    <>
      {/* Splash — slides up on exit */}
      <SplashPage
        visible={phase === 'splash' || phase === 'transitioning'}
        exiting={phase === 'transitioning'}
        onStart={handleStart}
      />

      {/* Main app — slides up from bottom */}
      <MainPage visible={phase === 'main' || phase === 'transitioning'} />

      {/* Disclaimer overlay */}
      <DisclaimerModal visible={modalVisible} onDismiss={handleDismissModal} />
    </>
  )
}
