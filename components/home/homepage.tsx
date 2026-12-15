import { Footer } from "@/components/sections/Footer"
import { Navbar } from "@/components/sections/Navbar"

import { HomeSections } from "./sections"

export function HomePage() {
  return (
    <div id="top">
      <Navbar />
      <main id="main-content">
        <HomeSections />
      </main>
      <Footer />
    </div>
  )
}
