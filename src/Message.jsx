import React from "react";
import { useEffect, useState } from "react";

export const Message = ({ formData }) => {
    const [coords, setCoords] = useState({ x: 0, y: 0});
    
    useEffect(() => {
        const onMouseMove = ({ x, y }) => {
            setCoords({ x, y });
        }
        window.addEventListener('mousemove', onMouseMove);
        return () => {
            window.removeEventListener('mousemove', onMouseMove);
        }
    }, []);

    return (
        <div className="message-container">
            <div className="segment">
                <h2>Datos Enviados</h2>
            </div>
            
            <div className="data-display">
                <p><strong>Matrícula:</strong> {formData.matricula}</p>
                <p><strong>Nombre:</strong> {formData.nombre}</p>
                <p><strong>Apellidos:</strong> {formData.apellidos}</p>
                <p><strong>Edad:</strong> {formData.edad}</p>
                <p><strong>Universidad:</strong> {formData.universidad}</p>
                <p><strong>Carrera:</strong> {formData.carrera}</p>
            </div>
            
            <div className="segment">
                <small>Posición del mouse: {JSON.stringify(coords)}</small>
            </div>
        </div>
    );
}