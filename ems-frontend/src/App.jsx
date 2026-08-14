import './App.css'
// import HelloWorld from './HelloWorld.jsx'
import 'bootstrap/dist/css/bootstrap.min.css'
import ListEmployeeComponents from './components/ListEmployeeComponents.jsx'
import HeaderComponent from './components/HeaderComponent.jsx'
import FooterComponent from './components/FooterComponent.jsx'
import { BrowserRouter, Routes, Route} from 'react-router-dom'
import EmployeeComponent from './components/EmployeeComponent.jsx'

function App() {
  return (
    <>
    <BrowserRouter>
      <HeaderComponent />
      <Routes>
        <Route path="/" element={<ListEmployeeComponents />} />
        {/* http//localhost:8080/employees */}
        <Route path="/employees" element={<ListEmployeeComponents />} />
        {/* http//localhost:8080/add-employee */}
        <Route path="/add-employee" element={<EmployeeComponent />} />
        {/* http//localhost:8080/update-employee/:id */}
        <Route path="/edit-employee/:id" element={<EmployeeComponent />} />
      </Routes>
      <FooterComponent />
    </BrowserRouter>
    </>
  )
}

export default App
