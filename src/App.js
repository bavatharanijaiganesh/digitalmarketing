import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import DigitalMarketing from './components/DigitalMarketing.jsx';
import ThankYou from './components/ThankYou.jsx';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Navigate to="/digitalmarketing-course-in-coimbatore" />} />
        <Route path="/digitalmarketing-course-in-coimbatore" element={<DigitalMarketing />} />
        <Route path="/digitalmarketing-course-in-coimbatore/thank-you" element={<ThankYou />} />
      </Routes>
    </Router>
  );
}

export default App;
