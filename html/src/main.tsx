import { createRoot } from 'react-dom/client';
import { Academy } from './Academy';
import './academy.css';

const root = document.getElementById('root');
if (!root) throw new Error('Brak elementu głównego aplikacji.');
createRoot(root).render(<Academy />);
