import { createRoot } from 'react-dom/client';
import { Course } from './Course';
import { Playground } from './playground/Playground';
import './course.css';

const standalone = new URLSearchParams(location.search).get('editor') === '1';
if (standalone) document.title = 'Edytor Python — PyKwarc';
createRoot(document.getElementById('root')!).render(standalone ? <Playground /> : <Course />);
