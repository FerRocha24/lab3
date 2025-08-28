import React from 'react';
import { useEffect, useState } from 'react';
import { Message } from './Message';
import './App.css';

export const SimpleForm = () => {
    const [formState, setFormState] = useState({
        matricula: '',
        nombre: '',
        apellidos: '',
        edad: '',
        universidad: '',
        carrera: ''
    });
    
    const [showMessage, setShowMessage] = useState(false);
    const [submittedData, setSubmittedData] = useState(null);
    
    const { matricula, nombre, apellidos, edad, universidad, carrera } = formState;
    
    const onInputChange = ({ target }) => {
        const { name, value } = target;
        setFormState({
            ...formState, 
            [name]: value
        });
    }
    
    const handleSubmit = (e) => {
        e.preventDefault();
        // Guardar una copia de los datos en el momento del envío
        setSubmittedData({ ...formState });
        setShowMessage(true);
    }
    
    return (
        <div className="form-container">
            <form onSubmit={handleSubmit}>
                <div className="segment">
                    <h1>Registro de Estudiante</h1>
                </div>
                
                <label>
                    <input 
                        type="text" 
                        name="matricula"
                        placeholder="Matrícula"
                        value={matricula}
                        onChange={onInputChange}
                    />
                </label>
                
                <label>
                    <input 
                        type="text" 
                        name="nombre"
                        placeholder="Nombre"
                        value={nombre}
                        onChange={onInputChange}
                    />
                </label>
                
                <label>
                    <input 
                        type="text" 
                        name="apellidos"
                        placeholder="Apellidos"
                        value={apellidos}
                        onChange={onInputChange}
                    />
                </label>
                
                <label>
                    <input 
                        type="text" 
                        name="edad"
                        placeholder="Edad"
                        value={edad}
                        onChange={onInputChange}
                    />
                </label>
                
                <label>
                    <input 
                        type="text" 
                        name="universidad"
                        placeholder="Universidad"
                        value={universidad}
                        onChange={onInputChange}
                    />
                </label>
                
                <label>
                    <input 
                        type="text" 
                        name="carrera"
                        placeholder="Carrera"
                        value={carrera}
                        onChange={onInputChange}
                    />
                </label>
                
                <button className="red" type="submit">
                    Enviar
                </button>
            </form>
            
            {showMessage && submittedData && <Message formData={submittedData} />}
        </div>
    )
}