import React from 'react';
import Home from './pages/Home';
import AddNoteForm from './pages/AddNoteForm';
import { Route, Routes, BrowserRouter } from "react-router-dom";
import Register from './pages/Register';
import Login from './pages/Login';
import ProtectedRoute from './components/protecter/ProtectedRoute';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

const App = () => {
  return (
    <BrowserRouter>
      <ToastContainer position="top-right" autoClose={3000} hideProgressBar={false} newestOnTop closeOnClick pauseOnHover draggable />
      <Routes>
        <Route path='/register' element={<Register />} />
        <Route path='/login' element={<Login />} />
        <Route
          path="/"
          element={
            <ProtectedRoute>
              <Home />
            </ProtectedRoute>
          }
        />
        <Route
          path="/addnote"
          element={
            <ProtectedRoute>
              <AddNoteForm />
            </ProtectedRoute>
          }
        />
      </Routes>
    </BrowserRouter>
  );
};

export default App;