'use client'

import { cn, sortByOrder } from "@/lib/utils"
import "keen-slider/keen-slider.min.css"
import { useKeenSlider } from "keen-slider/react"
import Image from "next/image"
import { useState } from "react"
import ThumbnailPlugin from "../../plugin/ThumbnailPlugin"
import { ProductImage } from "@/generated/prisma/client"

export default function ProductGallery({ images:_images }: { images: ProductImage[] }) {

  const images = sortByOrder(_images);

  const [currentSlide, setCurrentSlide] = useState(1)

  const [sliderRef, instanceRef] = useKeenSlider<HTMLDivElement>({
    initial: 0,
    slideChanged(slider) {
      setCurrentSlide(slider.track.details.rel)
    },
  })

  const [thumbnailRef] = useKeenSlider<HTMLDivElement>(
    {
      initial: 0,
      slides: {
        perView: images.length,
      },
    },
    [ThumbnailPlugin(instanceRef)]
  )

  return (
    <div className="flex flex-col gap-3 w-full max-w-lg mx-auto">
      <div ref={sliderRef} className="keen-slider rounded-2xl overflow-hidden shadow-xl">
        {images.map(({alt,url,id}) => (
          <div key={id} className="keen-slider__slide relative w-full h-90 aspect-video">
            <Image
              src={url}
              alt={alt ?? ''}
              fill
              className="object-cover"
            />
          </div>
        ))}
      </div>

      <div ref={thumbnailRef} className="keen-slider mt-2">
        {images.map(({url,alt,id},i) => (
          <div
            key={id}
            className={cn(
              "keen-slider__slide h-20 relative overflow-hidden rounded-md cursor-pointer transition-all duration-300 border-2 border-transparent scale-100",
              currentSlide === i ? "opacity-100 scale-95" : "opacity-50 hover:opacity-75"
            )}
          >
            <Image
              src={url}
              alt={alt ?? ''}
              fill
              className="object-cover pointer-events-none"
            />
          </div>
        ))}
      </div>
    </div>
  )
}