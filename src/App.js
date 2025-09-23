import React from 'react';
import SweetList from './components/SweetList';

export default function App() {
  return (
    <div className="app">
      <header className="app-header">
        <h1>Sweet Shop 🍬</h1>
      </header>
      <main className="container">
        <SweetList />
      </main>
    </div>
  );
}
