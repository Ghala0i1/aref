import { Route, Routes } from 'react-router-dom'
import { Layout } from './components/Layout.tsx'
import { AboutPage } from './pages/About.tsx'
import { HakeemPage } from './pages/Hakeem.tsx'
import { HakeemResultPage } from './pages/HakeemResult.tsx'
import { HomePage } from './pages/Home.tsx'
import { WasfatiPage } from './pages/Wasfati.tsx'
import { WasfatiResultPage } from './pages/WasfatiResult.tsx'

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<HomePage />} />
        <Route path="/wasfati" element={<WasfatiPage />} />
        <Route path="/wasfati/result" element={<WasfatiResultPage />} />
        <Route path="/wasfati/result/:drugId" element={<WasfatiResultPage />} />
        <Route path="/hakeem" element={<HakeemPage />} />
        <Route path="/hakeem/result" element={<HakeemResultPage />} />
        <Route path="/about" element={<AboutPage />} />
      </Route>
    </Routes>
  )
}
