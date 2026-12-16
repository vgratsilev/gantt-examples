import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { LicenseInfo } from '@mui/x-license'
import App from './App.tsx'

const muiLicenseKey = import.meta.env.VITE_MUI_X_LICENSE_KEY
if (muiLicenseKey) LicenseInfo.setLicenseKey(muiLicenseKey)

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
