import './App.css';
import NavBar from './admin/component/NavBar';
import Register from './guest/component/Register';
import Login from './guest/component/Login';
import Allcars from './admin/component/Allcars'
function App() {
  return (
    <div className="App">
      {/* <Allcars/> */}
      {/* <NavBar/> */}
      <Register/>
      <Login/>
    </div>
  );
}

export default App;
