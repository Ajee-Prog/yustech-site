import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import './App.css';
import './style.css';
import "bootstrap/dist/css/bootstrap.min.css";
import  Home  from "./pages/Home";
import  Services  from "./pages/Services";
import  Products  from "./pages/Products";
import  Portfolio  from "./pages/Portfolio";
import  Team  from "./pages/Team";
import  Contact  from "./pages/Contact";
import {useEffect, useState} from 'react';
import Navigation from './pages/Navigation';
import Footer from "./pages/Footer";
// import courses from './coursesList';
import Courses from './pages/Courses';
import About from './pages/About';


const Nav = ({name})=>{
  const [count, seCount] = useState(0);
  const [hasLike, setHasLike] = useState(false);


  useEffect(()=>{console.log(`${name} has been liked: ${hasLike}`)}, [hasLike]);


  return (
  <div className='nav' onClick={()=>{seCount(count+1)}}>
    <h1>{name} - {count}</h1>
    <button onClick={()=>setHasLike(!hasLike)}>{hasLike? 'Liked': 'Like'}</button>
  </div>
);
}

function App() {
  return (
    

    




    <div className="App">

      <Router>
         <Navigation />
          {/* <section> */}
        <Home />
      {/* </section> */}
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/services' element={<Services />} />
        <Route path='/products' element={<Products />} />
        <Route path='/portfolio' element={<Portfolio />} />
        <Route path='/team' element={<Team />} />
        <Route path='/courses' element={<Courses />} />
        <Route path='/contact' element={<Contact />} />
        <Route path='/about' element={<About />} />
      </Routes>
    </Router>


     
     
      <header className="App-header">
       
         <div className='row1'>
          <div className='col1'>
            <h1> Transform Your Career in Tech with YusTech</h1>
            <p> Gain advanced Software skills and connect with <br/> industry professionals through our comprehensive training programs.</p>
            <p> <a href='' className='learning-btn' > Start Learning Today</a> </p>
          </div>
          <div className='col2'> </div>
         </div>
      </header>

      {/* <Nav  name="Mr Yusuf"/> */}
      <Nav  name="Mr Yusuf"/>
      {/* <ul>
        {courses.map((course)=>{
          return <Courses name={course.name} duration={course.duration} id={course.id} url={course.url} key={course.id}/>
          })}
      </ul> */}
      < Footer />
    </div>
  );
}

export default App;
