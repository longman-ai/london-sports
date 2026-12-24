import Link from 'next/link'
import Image from 'next/image'

interface BrandProps {
  dark?: boolean
  className?: string
}

/** The London Lanes: parallel track curves, a recognisable L at small sizes. */
export default function Brand({ dark = false, className = '' }: BrandProps) {
  return (
    <Link
      href="/"
      aria-label="London Sports Community home"
      className={`inline-flex shrink-0 items-center gap-2.5 rounded-md focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-emerald-600 ${className}`}
    >
      <Image src="/icon.svg" width={40} height={40} alt="" unoptimized className="shrink-0" />
      <span className="flex flex-col justify-center whitespace-nowrap">
        <span className={`text-[18px] leading-[1.15] font-extrabold tracking-[-0.04em] ${dark ? 'text-white' : 'text-stone-900'}`}>London Sports</span>
        <span className={`mt-0.5 text-[9px] leading-tight font-bold uppercase tracking-[0.21em] ${dark ? 'text-emerald-200' : 'text-emerald-700'}`}>Community</span>
      </span>
    </Link>
  )
}
