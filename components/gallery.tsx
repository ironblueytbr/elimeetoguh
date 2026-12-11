'use client'

import { useEffect, useRef, useState } from 'react'
import Image from 'next/image'
import { ArrowLeft, ArrowRight, X, MoveUpRight } from 'lucide-react'

export type GalleryImage = { src: string; alt: string }
export function Gallery({ images }: { images: GalleryImage[] }) {
  const [index, setIndex] = useState<number | null>(null)
  const dialog = useRef<HTMLDialogElement>(null)
  useEffect(() => { if (index !== null && !dialog.current?.open) dialog.current?.showModal(); if (index === null && dialog.current?.open) dialog.current.close() }, [index])
  const move = (step: number) => setIndex(current => current === null ? 0 : (current + step + images.length) % images.length)
  return <><div className="gallery-grid">{images.map((image, i) => <button key={`${image.src}-${i}`} className={`gallery-image gallery-image-${i + 1}`} onClick={() => setIndex(i)} aria-label={`Agrandir : ${image.alt}`}><Image src={image.src} alt={image.alt} fill sizes="(max-width: 768px) 100vw, 33vw"/><span><MoveUpRight size={18}/></span></button>)}</div><dialog ref={dialog} className="lightbox" onClose={() => setIndex(null)} aria-label="Galerie de desserts">{index !== null && <div className="lightbox-inner"><button className="lightbox-close" onClick={() => setIndex(null)} aria-label="Fermer"><X /></button><Image src={images[index].src} alt={images[index].alt} width={1200} height={900}/><div className="lightbox-bottom"><p>{images[index].alt}</p><div><button onClick={() => move(-1)} aria-label="Image précédente"><ArrowLeft /></button><button onClick={() => move(1)} aria-label="Image suivante"><ArrowRight /></button></div></div></div>}</dialog></>
}
