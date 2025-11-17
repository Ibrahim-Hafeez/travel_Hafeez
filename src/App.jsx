import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import React from 'react'
import Header from './components/Header'
import About from './components/About'
import Destinations from './components/Destinations'
import Goals from './components/Goals'

function App() {
  return (
    <div className="app">
      <Header />
      <main className="container">
        <About />
        <Destinations />
        <Goals />
      </main>
      <footer className="footer">
        <p>Made with ❤️ — Hafeez</p>
      </footer>
    </div>
  )
}

export default App
