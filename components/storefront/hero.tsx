import Image from 'next/image'
import { primaryButtonClassName } from '@/lib/ui-classes'

export function Hero() {
  return (
    <section className="flex flex-col gap-5 px-4 pt-4 md:px-8">
      <h1 className="sr-only">كليدج: الجمال مش مجرد مظهر</h1>
      <div className="animate-fade-up overflow-hidden rounded-3xl shadow-xl shadow-primary/10">
        <Image
          src="/images/kledje-cover.jpeg"
          alt="كليدج: الجمال مش مجرد مظهر، دي تجربة ذكية مستنيناك تعيشيها"
          width={1242}
          height={380}
          priority
          sizes="(min-width: 768px) 768px, 100vw"
          className="h-auto w-full"
        />
      </div>
      <p
        className="animate-fade-up text-pretty leading-relaxed text-muted-foreground"
        style={{ animationDelay: '120ms' }}
      >
        منتجات العناية والجمال من البراندات المختارة، واطلبي من موبايلك في دقايق.
      </p>
      <a
        href="#products"
        className={`${primaryButtonClassName} animate-fade-up w-full md:w-fit`}
        style={{ animationDelay: '200ms' }}
      >
        تسوقي المنتجات
      </a>
    </section>
  )
}
