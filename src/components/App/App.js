import React from 'react';
import { Redirect, Route, Switch, useHistory } from 'react-router-dom';
import logo from '../../images/LOGO-SIGMA.png';
import './App.css';
import { CurrentUserContext } from '../../contexts/CurrentUserContext';
import Header from '../Header/Header';


function App() {
   const [currentUser, setCurrentUser] = React.useState(false);

  return (
    <CurrentUserContext.Provider value={currentUser}>
      <div className="App">
        <Header />

      </div>
   </CurrentUserContext.Provider>
  );
}

export default App;
