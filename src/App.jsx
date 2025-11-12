import React from 'react'
import Navbar from './Components/Navbar.jsx'
import News from './Components/News.jsx'
import {
  BrowserRouter as Router,
  Routes,
  Route
} from "react-router-dom"

const App = () => {
  return (
    <div>
    <Router>
    <Navbar/>
    <Routes>
      <Route exact key="general" path="/" element={<News category="general"/>}>Home</Route>
      <Route exact key="Business" path="/business" element={<News category="Business"/>}>Business</Route>
      <Route exact key="Entertainment" path="/entertainment" element={<News category="Entertainment"/>}>Entertainment</Route>
      <Route exact key="health" path="/health" element={<News category="Health"/>}>Health</Route>
      <Route exact key="Science" path="/science" element={<News category="Science"/>}>Science</Route>
      <Route exact  key="Sports" path="/sports" element={<News category="Sports"/>}>Sports</Route>
      <Route exact key="General" path="/general" element={<News category="General"/>}>General</Route>
      <Route exact key="Technology" path="/technology" element={<News category="Technology"/>}>Technology</Route>
    </Routes>
    </Router>
    </div>
  )
}

export default App