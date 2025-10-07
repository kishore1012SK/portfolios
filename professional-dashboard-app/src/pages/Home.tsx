import React from 'react';
import { Link } from 'react-router-dom';
import './styles/index.css';

const Home: React.FC = () => {
  return (
    <div className="home-container">
      <h1>Welcome to the Professional Dashboard</h1>
      <p>Your one-stop solution for managing your projects and tasks efficiently.</p>
      <nav>
        <ul>
          <li>
            <Link to="/dashboard">Go to Dashboard</Link>
          </li>
          <li>
            <Link to="/about">About Us</Link>
          </li>
          <li>
            <Link to="/contact">Contact</Link>
          </li>
        </ul>
      </nav>
    </div>
  );
};

export default Home;