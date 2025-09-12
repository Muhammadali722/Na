// import { createRoot } from 'react-dom/client'
// import './index.css'
// import App from './App.tsx'
// import { BrowserRouter } from 'react-router-dom'
// import { CookiesProvider } from 'react-cookie'
// import { ToastContainer } from 'react-toastify'

// createRoot(document.getElementById('root')!).render(
// 	<CookiesProvider>
// 		<BrowserRouter>
// 			<ToastContainer />
// 			<App />
// 		</BrowserRouter>
// 	</CookiesProvider>
// )

import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import { BrowserRouter } from 'react-router-dom'
import { CookiesProvider } from 'react-cookie'
import { ToastContainer } from 'react-toastify'
// import { StudentProvider } from './Context/context.tsx'

createRoot(document.getElementById('root')!).render(
  <CookiesProvider>
    <BrowserRouter>
      {/* <StudentProvider>    */}
        <ToastContainer />
        <App />
      {/* </StudentProvider> */}
    </BrowserRouter>
  </CookiesProvider>
)
