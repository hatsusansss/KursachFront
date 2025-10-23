import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { CssBaseline, Container } from '@mui/material';
import NavBar from './components/NavBar';
import EquipmentPage from './pages/EquipmentPage';
import FloorPlanPage from './pages/FloorPlanPage';

function App() {
  return (
    <Router>
      <CssBaseline />
      <NavBar />
      <Container maxWidth="xl" sx={{ mt: 4 }}>
        <Routes>
          <Route path="/" element={<EquipmentPage />} />
          <Route path="/floor-plan" element={<FloorPlanPage />} />
        </Routes>
      </Container>
    </Router>
  );
}

export default App;