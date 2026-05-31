import React from 'react';
import './Header.css';
import HeaderMenu from '../HeaderMenu/HeaderMenu';
import { Link, NavLink } from 'react-router-dom';
import logo from '../../images/LOGO-SIGMA.png'


export default function Header() {
    return (
        <header className='header'>
            <img src= {logo}  className='header__logo'/>
            <HeaderMenu />
        </header>
    )
}