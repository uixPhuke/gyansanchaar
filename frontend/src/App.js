import React from 'react'
import Header from './pages/headers/Header';
import Home from './pages/mainpages/Home';
import StudyGoals from './pages/mainpages/StudyGoals';
import ExplorePrograms from './pages/mainpages/ExplorePrograms';

const App = () => {
  return (
    <div>
      <Header />
      <main className="pt-16">
        <Home />
        <StudyGoals />
        <ExplorePrograms/>
      </main>
    </div>
  );
}

export default App