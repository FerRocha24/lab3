import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './App.css';
import { SimpleForm } from './SimpleForm.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <SimpleForm></SimpleForm>
  </StrictMode>,
)
