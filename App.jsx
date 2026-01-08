import { BrowserRouter, Routes, Route } from "react-router-dom";
import ParticipantForm from "./ParticipantForm";
import Quiz from "./Quiz";
import Staff from "./Staff";
import ThankYou from "./thankyou";
import Start from "./pages/Start";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<ParticipantForm />} />
        <Route path="/quiz" element={<Quiz />} />
        <Route path="/staff" element={<Staff />} />
        <Route path="/thankyou" element={<ThankYou />} />
        <Route path="/" element={<Start />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
