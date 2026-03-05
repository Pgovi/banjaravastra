import EcommerceStore from './EcommerceStore.jsx'
import { Analytics } from '@vercel/analytics/react'
import { SpeedInsights } from '@vercel/speed-insights/react'

export default function App() {
  return (
    <>
      <EcommerceStore />
      <Analytics />
      <SpeedInsights />
    </>
  )
}
