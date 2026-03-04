import React from 'react'
import { Link } from 'react-router-dom'
import { NavLink } from 'react-router-dom';

import sidebar from './Sidebar.module.css'

export default function Sidebar() {
  return (
    <>
        <button className="btn bg-transparent border-1 border-secondary rounded position-fixed top-0 start-0 px-3 m-3 d-lg-none d-flex align-items-center justify-content-center" id={sidebar.toggleBtn} type="button" data-bs-toggle="offcanvas" data-bs-target="#offcanvasNavbar">
            <i className="fa-solid fa-bars fs-4 text-dark"></i>
        </button>
        <div className="offcanvas offcanvas-start" tabIndex="-1" id="offcanvasNavbar">
            <div className="offcanvas-header">
                <button type="button" className="btn-close" data-bs-dismiss="offcanvas"></button>
            </div>
            <div className="offcanvas-body d-flex flex-column p-0">
                <div className="flex-grow-1 d-flex flex-column text-center">
                    <div className={`${sidebar.accImg} mt-5 my-4 mx-auto`}></div>
                    <h1 className='playfair-font fs-4 fw-bold'>
                        <Link className='text-dark text-decoration-none' to='#'>
                        Jackson Ford
                        </Link>
                    </h1>
                    <p className={`${sidebar.accP} quicksand-font text-uppercase`}>
                        <Link className={`${sidebar.pLink} text-decoration-none`} to='#'>
                        UI/UX/designer
                        </Link> in Philippines
                    </p>
                    <ul className={`${sidebar.list} quicksand-font navbar-nav flex-column text-center text-uppercase`}>
                        <li className={`${sidebar.navItem} fw-medium`}>
                            <NavLink className={`nav-link ${sidebar.customNavLink}`} to="/home">Home</NavLink>
                        </li>
                        <li className={`${sidebar.navItem} fw-medium`}>
                            <NavLink className={`nav-link ${sidebar.customNavLink}`} to="/about">About</NavLink>
                        </li>
                        <li className={`${sidebar.navItem} fw-medium`}>
                            <NavLink className={`nav-link ${sidebar.customNavLink}`} to="/skills">Skills</NavLink>
                        </li>
                        <li className={`${sidebar.navItem} fw-medium`}>
                            <NavLink className={`nav-link ${sidebar.customNavLink}`} to="/experience">experience</NavLink>
                        </li>
                        <li className={`${sidebar.navItem} fw-medium`}>
                            <NavLink className={`nav-link ${sidebar.customNavLink}`} to="/work">work</NavLink>
                        </li>
                    </ul>
                </div>
            </div>
        </div>
        <nav className="navbar navbar-light position-relative navbar-expand-lg d-lg-block d-none bg-light vh-100 ">
            <div className="container-fluid">
                <div className="mx-auto flex-column">
                    <div className={`${sidebar.accImg} mt-5 my-4 mx-auto`}></div>
                    <h1 className='playfair-font fs-4 fw-bold text-center'>
                        <Link className='text-dark text-decoration-none' to='#'>Jackson Ford</Link>
                    </h1>
                    <p className={`${sidebar.accP} quicksand-font text-uppercase text-center`}>
                        <Link className={`${sidebar.pLink} text-decoration-none`} to='#'>UI/UX/designer </Link>in Philippines
                    </p>
                        <ul className={`${sidebar.list} quicksand-font navbar-nav flex-column text-center text-uppercase`}>
                            <li className={`${sidebar.navItem} fw-medium`}>
                                <NavLink className={`nav-link ${sidebar.customNavLink}`} to="/home">Home</NavLink>
                            </li>
                            <li className={`${sidebar.navItem} fw-medium`}>
                                <NavLink className={`nav-link ${sidebar.customNavLink}`} to="/about">About</NavLink>
                            </li>
                            <li className={`${sidebar.navItem} fw-medium`}>
                                <NavLink className={`nav-link ${sidebar.customNavLink}`} to="/skills">Skills</NavLink>
                            </li>
                            <li className={`${sidebar.navItem} fw-medium`}>
                                <NavLink className={`nav-link ${sidebar.customNavLink}`} to="/experience">experience</NavLink>
                            </li>
                            <li className={`${sidebar.navItem} fw-medium`}>
                                <NavLink className={`nav-link ${sidebar.customNavLink}`} to="/work">work</NavLink>
                            </li>
                        </ul>
                </div>
            </div>
        </nav>
    </>
  );
}
