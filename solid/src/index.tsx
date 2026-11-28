/* @refresh reload */
import { render } from '@solidjs/web';
import './index.css';
import App from './App.tsx';
import { ApiContext, apiContextValue } from './api';
import { client } from './api/client';

render(
  () => (
    <ApiContext value={apiContextValue(client)}>
      <App />
    </ApiContext>
  ),
  document.getElementById('root')!
);
