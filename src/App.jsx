import React from "react";
import Ocr from "./components/Ocr";
import Homepage from "./components/Homepage"
import Medicalreport from "./components/Medicalreport";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { ThemeProvider } from "./contexts/ThemeContext";
import ThemeToggle from "./components/ThemeToggle";
import "./App.css";


const App = () => {
  return (
    <ThemeProvider>
      <main className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 transition-colors duration-300">
        <div className='main'>
          <div className='gradient' />
        </div>

        <div className='app'>
          <ThemeToggle />
          <BrowserRouter>
            <Routes>
              <Route path="/" element={<Homepage />}>
              </Route>
              <Route path="ocr" element={<Ocr />}>

              </Route>
              <Route path="medical" element={<Medicalreport />}>

              </Route>
            </Routes>
          </BrowserRouter>

        </div>
      </main>
    </ThemeProvider>
  );
};

export default App;
