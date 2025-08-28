import React from "react";
import "./LoginPage.css";

function LoginPage({ onRegisterClick }) {
  return (
    <div className="login-container">
        
      {/* Imagen de bienvenida */}
      <div className="login-header">
        <img 
          src="/img/welcome.png"   
          alt="Bienvenido" 
          className="welcome-img"
        />
        <h2>¡Bienvenido!</h2>
      </div>

      {/* Formulario */}
      <form className="login-form">
        <input type="email" placeholder="Correo electrónico" required />
        <input type="password" placeholder="Contraseña" required />
        <button type="submit">Ingresar</button>
      </form>

      {/* Texto de registro */}
      <p className="register-text">
        ¿No tienes cuenta?{" "}
        <button className="register-btn" onClick={onRegisterClick}>
          Regístrate
        </button>
      </p>
    </div>
  );
}

export default LoginPage;
