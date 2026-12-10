import Image from 'next/image'
import { primaryButtonClassName } from '@/lib/ui-classes'

export function Hero() {
  return (
    <section className="relative isolate overflow-hidden">
      <Image
        src="/images/kledje-cover.jpeg"
        alt=""
        fill
        priority
        sizes="100vw"
        className="-z-10 object-cover object-[70%_center]"
      />
      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-background via-background/75 to-background/20" />

      <div className="flex min-h-96 flex-col justify-end gap-4 px-5 pt-24 pb-10 md:px-10">
        <h1 className="text-balance text-4xl leading-tight font-bold md:text-5xl">
          الجمال مش مجرد مظهر
        </h1>
        <p className="text-pretty text-lg leading-relaxed text-foreground/90">
          دي تجربة ذكية مستنيناك تعيشيها
        </p>
        <a href="#products" className={`${primaryButtonClassName} w-fit`}>
          تسوقي المنتجات
        </a>
      </div>
    </section>
  )
}
