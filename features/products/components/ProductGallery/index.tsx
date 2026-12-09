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
    <div className="flex w-full flex-col gap-3 lg:sticky lg:top-24">
      <div ref={sliderRef} className="keen-slider overflow-hidden rounded-2xl shadow-xl">
        {images.map(({alt,url,id}) => (
          <div key={id} className="keen-slider__slide relative aspect-[4/5] w-full sm:aspect-square lg:aspect-[4/5]">
            <Image
              src={url}
              alt={alt ?? ''}
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
          </div>
        ))}
      </div>

      <div ref={thumbnailRef} className="keen-slider mt-2">
        {images.map(({url,alt,id},i) => (
          <div
            key={id}
            className={cn(
              "keen-slider__slide relative h-16 overflow-hidden rounded-md cursor-pointer border-2 border-transparent transition-all duration-300 sm:h-20",
              currentSlide === i ? "opacity-100 scale-95" : "opacity-50 hover:opacity-75"
            )}
          >
            <Image
              src={url}
              alt={alt ?? ''}
              fill
              className="object-cover pointer-events-none"
              sizes="80px"
            />
          </div>
        ))}
      </div>
    </div>
  )
}