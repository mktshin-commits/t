"use client"

import Image from "next/image"

export function MeshBackground() {
  return (
    <div className="fixed inset-0 -z-10">
      <Image
        src="/images/mesh-bg.jpg"
        alt=""
        fill
        className="object-cover"
        priority
        quality={90}
      />
      <div className="absolute inset-0 bg-background/60" />
    </div>
  )
}
