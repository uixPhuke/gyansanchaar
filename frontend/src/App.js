import React from 'react'
import Header from './pages/header/Header';
import Home from './pages/main-pages/home/Home';
import StudyGoals from './pages/main-pages/home/StudyGoals';
import ExplorePrograms from './pages/main-pages/home/ExplorePrograms';
import Colleges from './pages/main-pages/home/Colleges';
import College from './pages/main-pages/home/CollegeP';
import Courses from './pages/main-pages/home/Coursrs';
import NewsLetter from './pages/newsletter/NewsLetter';
import Footer from './pages/footer/Footer';



const App = () => {
  return (
    <div>
      <Header />
      <main className="pt-16">
        <Home />
        <StudyGoals />
        <ExplorePrograms />
        <Colleges />
        <College />
        <Courses />
     
        <Footer/>
      </main>
    </div>
  );}

export default App