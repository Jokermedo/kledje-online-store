import Image from 'next/image'
import { primaryButtonClassName } from '@/lib/ui-classes'

export function Hero() {
  return (
    <section className="flex flex-col gap-5 px-4 pt-4 md:px-8">
      <h1 className="sr-only">كليدج: الجمال مش مجرد مظهر</h1>
      <Image
        src="/images/kledje-cover.jpeg"
        alt="كليدج: الجمال مش مجرد مظهر، دي تجربة ذكية مستنيناك تعيشيها"
        width={1242}
        height={380}
        priority
        sizes="(min-width: 768px) 768px, 100vw"
        className="h-auto w-full rounded-2xl"
      />
      <a href="#products" className={`${primaryButtonClassName} w-full md:w-fit`}>
        تسوقي المنتجات
      </a>
    </section>
  )
}
