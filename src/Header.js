import React from 'react';
import './Header.css';

function Header() {
    return (
        <header className="header">
            <img src="/images/chef.jpg" alt="Chef profesional" />
            <h1>Tu Nombre</h1>
            <h2>Chef especializado en cocina fusión</h2>
            <p>"Apasionado por transformar ingredientes en experiencias memorables."</p>
            <a href="/CV.pdf" className="btn">Descargar CV</a>
            <div className="redes">
                <a href="https://linkedin.com">LinkedIn</a>
                <a href="https://instagram.com">Instagram</a>
            </div>
        </header>
    );
}

export default Header;
