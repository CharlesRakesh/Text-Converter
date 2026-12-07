import React from 'react';
import PropTypes from 'prop-types';
import { Link } from 'react-router-dom';

// export default function Navbar({siteTitle='Raesh', homeTitle='Def Home', aboutTitle='Def About', contactTitle='Def Contact'}) {
export default function Navbar(props) {

  // const navItems = {
  //   'siteTitle': siteTitle,
  //   'homeTitle': homeTitle,
  //   'aboutTitle': aboutTitle,
  //   'contactTitle': contactTitle
  // };
  // for (const key in navItems) {
  //   if (navItems.hasOwnProperty(key)) {
  //     if (typeof navItems[key] !== 'string') {
  //         throw new Error('Navbar props '+key+' must be strings.');
  //       }
  //   }
  // }

  
  return (
    <div className={`NavBar navbar-${props.mode} bg-${props.mode}`}>
      <div className="container">
          <div className="row">
            <nav className={`navbar navbar-expand-lg navbar-${props.mode} bg-${props.mode}`}>
              <div className="container-fluid">
                <Link className="navbar-brand" to="/">{props.siteTitle}</Link>
                <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
                  <span className="navbar-toggler-icon"></span>
                </button>
                <div className="collapse navbar-collapse" id="navbarSupportedContent">
                  <ul className="navbar-nav m-auto mb-2 mb-lg-0">
                    <li className="nav-item">
                      <Link className="nav-link active" aria-current="page" to="/">{props.homeTitle}</Link>
                    </li>
                    <li className="nav-item">
                      <Link className="nav-link" to="/about">{props.aboutTitle}</Link>
                    </li>
                    <li className="nav-item">
                      <Link className="nav-link" to="/">{props.contactTitle}</Link>
                    </li>
                  </ul>
                  <div className={`form-check form-switch text-${props.mode === 'light'?'dark':'light'}`}>
                    <input className="form-check-input" onClick={props.toggleMode} type="checkbox" role="switch" id="switchCheckDefault"/>
                    <label className="form-check-label" htmlFor="switchCheckDefault">Enable Mode </label>
                  </div>
                </div>
              </div>
            </nav>
          </div>
      </div>
    </div>
  )
}


// Add PropTypes validation
Navbar.propTypes = {
  siteTitle: PropTypes.string.isRequired,
  homeTitle: PropTypes.string.isRequired,
  aboutTitle: PropTypes.string.isRequired,
  contactTitle: PropTypes.string.isRequired,
};