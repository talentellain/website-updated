'use client'

import SmoothScroll from '../src/components/SmoothScroll'
import Navbar from '../src/components/Navbar'
import ScrollToTop from './scroll-to-top'

export default function ClientLayout({ children }) {
  return (
    <>
      <ScrollToTop />
      <SmoothScroll>
        <div className="page-container">
          <Navbar />
          {children}
        </div>
      </SmoothScroll>
    </>
  )
}
