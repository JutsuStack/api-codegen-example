import { mount } from 'svelte';
import './app.css';
import App from './App.svelte';
import { configureApi } from './lib/api';
import { client } from './lib/api/client';

// One client for the whole app; setApiContext(client) scopes one to a component tree instead.
configureApi(client);

export default mount(App, { target: document.getElementById('app')! });
