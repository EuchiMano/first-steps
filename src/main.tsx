import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { FirstStepsApp } from './FIrstStepsApp'
import { SecondStepsAdd } from './SecondStepsApp'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <FirstStepsApp></FirstStepsApp>
    {/* <SecondStepsAdd></SecondStepsAdd> */}
  </StrictMode>,
)
