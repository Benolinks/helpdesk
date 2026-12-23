import {BrowserRouter as Router,Routes, Route} from 'react-router-dom';

import Login from './pages/login';
import  Register  from './pages/register';
import   Home from './pages/home'
import CreateTicket from './pages/createTicket';
import  MyTickets  from './pages/myTickets';
import AdminDashboard from './pages/admin/admindashboard'
import Logout from './pages/logout';



const App = () => {
  return (
    <div>
      <Router>
        <Routes>
          <Route path='/' element={<Login/>}/>
          <Route path='/register' element={<Register/>}/>
          <Route path='/home' element={<Home/>}/>
          <Route path='/createTicket' element={<CreateTicket/>}/>
          <Route path='/myTickets' element={<MyTickets/>}/>
          <Route path='/adminDashboard' element={<AdminDashboard/>}/>
          <Route path='/logout' element={<Logout/>}/>
        </Routes>
      </Router>
      
    </div>
  )
}

export default App
