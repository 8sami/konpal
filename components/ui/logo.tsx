import Image from "next/image"

export function Logo({ className }: { className?: string }) {
  return (
    <Image
      src="/logo/konpal-logo-white.webp"
      alt="Konpal"
      width={780}
      height={184}
      sizes="(min-width: 640px) 560px, 90vw"
      className={className}
    />
  )
}
