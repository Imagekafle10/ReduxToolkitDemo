import React from "react";
import styled from "styled-components";
import { Link } from 'react-router-dom';


const Navbar = () => {
  return (
    <Wrapper>
      <header className="header w-[70vw]">
        <h1 className="title">Kafle Education Hub</h1>
        <p className="subtitle">One Destination for Complete Web Development</p>
      </header>
<nav className="navbar">
  <ul className="menu">
    <li>
      <Link to="/" data-item="Home">Home</Link>
    </li>
    <li>
      <Link to="/about" data-item="About">About</Link>
    </li>
    <li>
      <Link to="/projects" data-item="Projects">Projects</Link>
    </li>
    <li>
      <Link to="/code" data-item="Code">Code</Link>
    </li>
    <li>
      <Link to="/contact" data-item="Contact">Contact</Link>
    </li>
  </ul>
</nav>

    </Wrapper>
  );
};

const Wrapper = styled.section`
  background: linear-gradient(135deg, #4f46e5, #9333ea);
  color: #fff;
  text-align: center;
  padding: 2rem 0 3rem;

  .header {
    margin-bottom: 2rem
    width: 50vw;
  }

  .title {
    font-size: 2.8rem;
    font-weight: 700;
    letter-spacing: 1px;
    margin-bottom: 0.5rem;
  }

  .subtitle {
    font-size: 1.2rem;
    opacity: 0.9;
  }

  .navbar {
    background: rgba(255, 255, 255, 0.1);
    margin: 2rem auto 0;
    width: 80%;
    padding: 1rem 2rem;
    border-radius: 12px;
    backdrop-filter: blur(6px);
    box-shadow: 0 4px 20px rgba(0, 0, 0, 0.15);
  }

  .menu {
    display: flex;
    justify-content: center;
    flex-wrap: wrap;
    list-style: none;
    padding: 0;
    gap: 2rem;
  }

  .menu li a {
    position: relative;
    color: #fff;
    font-size: 1.1rem;
    text-transform: uppercase;
    text-decoration: none;
    letter-spacing: 1px;
    transition: color 0.3s ease-in-out;
  }

  .menu li a::after {
    content: "";
    position: absolute;
    bottom: -6px;
    left: 0;
    width: 0;
    height: 2px;
    background-color: #fff;
    transition: width 0.3s ease-in-out;
  }

  .menu li a:hover::after {
    width: 100%;
  }

  .menu li a:hover {
    color: #e0e0ff;
  }

  @media (max-width: 768px) {
    .navbar {
      width: 90%;
    }
    .menu {
      flex-direction: column;
      gap: 1rem;
    }
    .title {
      font-size: 2rem;
    }
  }
`;

export default Navbar;
