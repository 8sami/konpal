import { Cta } from "./cta"
import { Faq } from "./faq"
import { Goal } from "./goal"
import { Hero } from "./hero"
import { HowItWorks } from "./how-it-works"
import { LoopBand } from "./loop-band"
import { Name } from "./name"
import { Pillars } from "./pillars"
import { Progress } from "./progress"

export function HomeSections() {
  return (
    <>
      <Hero />
      <Name />
      <LoopBand />
      <Pillars />
      <Goal />
      <HowItWorks />
      <Progress />
      <Faq />
      <Cta />
    </>
  )
}
