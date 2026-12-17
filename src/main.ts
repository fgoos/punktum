import { mount } from 'svelte'
import './app.css'
import App from './App.svelte'
import { SPIELE } from './games'

// Gespeicherte Partien gleich beim Start lesen, damit Startmenü und Spiel sie sofort kennen.
for (const spiel of SPIELE) void spiel.zustand?.laden()

export default mount(App, { target: document.getElementById('app')! })
