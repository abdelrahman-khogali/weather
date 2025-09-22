
import './App.css';
import { createTheme,ThemeProvider } from '@mui/material';
import Home from './Home';
function App() {
  const them = createTheme({
    typography:{
      fontFamily:["statFont"]
    }
  })
  return (
 
    <div className="App">
     
          <ThemeProvider theme={them}>
       <Home/>
       </ThemeProvider>
     
   
    </div>
  );
}

export default App;
