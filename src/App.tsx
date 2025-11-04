import { BrowserRouter, Routes, Route } from 'react-router-dom'
import HomePage from './pages/HomePage'
import ExtractionPage from './features/extraction/ExtractionPage'

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/extract" element={<ExtractionPage />} />
      </Routes>
    </BrowserRouter>
  )
}