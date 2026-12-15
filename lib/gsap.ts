"use client"

import { useGSAP } from "@gsap/react"
import gsap from "gsap"
import { DrawSVGPlugin } from "gsap/DrawSVGPlugin"
import { ScrollTrigger } from "gsap/ScrollTrigger"

// Register once, in this client-only module. Every animated component imports
// GSAP from here so no component registers plugins itself.
gsap.registerPlugin(useGSAP, ScrollTrigger, DrawSVGPlugin)

export { gsap, useGSAP }
