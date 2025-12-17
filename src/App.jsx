import { ToastContainer } from 'react-toastify';

import AppRouter from './router/AppRouter';

function App() {
  return (
    <>
      <AppRouter />
      <ToastContainer position='top-right' autoClose={2000} limit={1} closeOnClick />
    </>

  );
}

export default App;


