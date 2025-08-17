import './App.css';
import { BrowserRouter, Route, Routes, Navigate } from 'react-router-dom';
import Home from './Home';
import Login from './Login';
import Register from './Register';
import { ToastContainer } from 'react-toastify';
import Appheader from './Appheader';
import AdminDashboard from './AdminDashboard'; 
import UserHome from "./UserHome";
import BookTicket from "./User/BookTicket";
import CancelTicket from './User/CancelTicket';
import SearchTrains from "./User/SearchTrains"
import TicketStatus from './User/TicketStatus';
import AddTrain from './Admin/AddTrain';
import ApproveTickets from './Admin/ApproveTickets';
import ManageTrains from './Admin/ManageTrains'; // New import


function App() {

  // Role-based route protection
  const RequireAuth = ({ children, role }) => {
    const user = JSON.parse(sessionStorage.getItem("user"));
    if (!user) {
      return <Navigate to="/login" />;
    }
    if (role && user.role !== role) {
      return <Navigate to="/" />;
    }
    return children;
  };

  return (
    <div className="App">
      <ToastContainer theme='colored' position='top-center'></ToastContainer>
      <BrowserRouter>
        <Appheader />
        <Routes>
          {/* public */}
          <Route path="/user-home" element={<UserHome />} />
          <Route path='/' element={<Home />} />
          <Route path='/login' element={<Login />} />
          <Route path='/register' element={<Register />} />

          {/* Admin route */}
          <Route
            path='/admin'
            element={
              <RequireAuth role="admin">
                <AdminDashboard />
              </RequireAuth>
            }
          />

          {/* User route */}
          <Route
            path='/user-home'
            element={
              <RequireAuth role="user">
                <Home />
              </RequireAuth>
            }
          />

          {/* User Routes */}
          <Route path="/search-trains" element={<SearchTrains />} />
          <Route path="/book-ticket" element={<BookTicket />} />
          <Route path="/cancel-ticket" element={<CancelTicket />} />
          <Route path="/ticket-status" element={<TicketStatus />} />


          {/* Admin Routes */}
          <Route path="/add-train" element={<AddTrain />} />
          <Route path="/approve-tickets" element={<ApproveTickets />} />
          <Route path="/manage-trains" element={<ManageTrains />} />


        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;
