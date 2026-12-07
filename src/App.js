import './App.css';
import React, {useState} from 'react';
import Navbar from './components/Navbar';
import TextForm from './components/TextForm';
import Alert from './components/Alert';
import About from './components/About';

import {
  BrowserRouter as Router,
  Routes,
  Route,
} from 'react-router-dom';


function App() {

  // This is the default useState is for Light to Dark Mode
  const [mode, setMode] = useState('light');

  // This useState is for Alert Message
  const [alert, setAlert] = useState(null);

  // This Toggle Function is for Alert Message
  const showAlert = (message, type)=>{
    setAlert({
      msg: message,
      type: type,
    })
    setTimeout(() => {
      setAlert(null);
    }, 1500);
  }

  // This Toggle Function is for Light to Dark Mode
  const toggleMode = ()=>{
    if(mode === 'light'){
      setMode('dark');
      document.body.style.backgroundColor = '#121212';
      document.body.style.color = '#ffffff';
      showAlert("Dark Mode has been enabled", "success");
    }
    else{
      setMode('light');
      document.body.style.backgroundColor = '#ffffff';
      document.body.style.color = 'black';
      showAlert("Light Mode has been enabled", "success");
    }
  }

  return (
    <div className="App">
      <Router>
        <Alert alert={alert}/>
        <Navbar siteTitle="Charles" homeTitle="Home" aboutTitle="About Us" contactTitle="Contact" mode={mode} toggleMode={toggleMode} />
        
        <Routes>
          <Route path="/" element={<TextForm formHeading="Enter the text to analyze below" mode={mode} />} />
          <Route path="/about" element={<About />} />
        </Routes>
      </Router>
    </div>
  );
}

export default App;