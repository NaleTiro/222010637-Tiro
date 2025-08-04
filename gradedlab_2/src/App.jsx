import React from 'react';
import './App.css';
import ProfileCard from './ProfileCard.jsx';
import Naledi1 from './Naledi1.jpeg';
import Naledi2 from './Naledi2.jpeg';

function App() {
  return (
    <div className="App">
      <h1>Meet the Team</h1>
      <div className="card-container">
        <ProfileCard 
          name="Naledi Tiro" 
          title="Frontend Developer" 
          image={Naledi1} 
          bio="Passionate about building beautiful, user-focused web apps." 
        />
        <ProfileCard 
          name="Thato Litha" 
          title="Backend Developer" 
          image={Naledi2}
          bio="Specializes in building scalable backend systems and APIs." 
        />
      </div>
    </div>
  );
}

export default App;
