import Image from "next/image";
import { cx } from "@/components/ui";

export function LaptopMockup({
  src,
  alt,
  priority = false,
  sizes = "(min-width: 1024px) 640px, 92vw",
  className,
}: {
  src: string;
  alt: string;
  priority?: boolean;
  sizes?: string;
  className?: string;
}) {
  return (
    <div className={cx("relative", className)}>
      <div className="rounded-t-[14px] border border-white/10 bg-gradient-to-b from-[#1b2538] to-[#0d1424] p-[2.2%] pb-[2.6%] shadow-[0_30px_80px_-30px_rgb(0_0_0/0.9)]">
        <div className="relative aspect-[16/10] overflow-hidden rounded-[4px] bg-navy">
          <Image
            src={src}
            alt={alt}
            fill
            sizes={sizes}
            priority={priority}
            className="object-cover object-top transition duration-700 ease-out group-hover/mock:scale-[1.03]"
          />
        </div>
      </div>
      <div className="relative mx-[-6%] h-[10px] rounded-b-[14px] bg-gradient-to-b from-[#2a3548] to-[#111a2b] sm:h-[14px]">
        <div className="absolute left-1/2 top-0 h-[4px] w-[14%] -translate-x-1/2 rounded-b-md bg-[#0b1220]" />
      </div>
    </div>
  );
}

export function PhoneMockup({
  src,
  alt,
  priority = false,
  sizes = "(min-width: 1024px) 200px, 34vw",
  className,
}: {
  src: string;
  alt: string;
  priority?: boolean;
  sizes?: string;
  className?: string;
}) {
  return (
    <div
      className={cx(
        "rounded-[22%/10.5%] border border-white/15 bg-[#0b1220] p-[4.5%] shadow-[0_30px_60px_-20px_rgb(0_0_0/0.95),0_0_0_1px_rgb(56_189_248/0.15)]",
        className,
      )}
    >
      <div className="relative aspect-[390/844] overflow-hidden rounded-[18%/8.5%] bg-navy">
        <Image src={src} alt={alt} fill sizes={sizes} priority={priority} className="object-cover object-top" />
        <div aria-hidden className="absolute left-1/2 top-[1.6%] h-[3.2%] w-[30%] -translate-x-1/2 rounded-full bg-black" />
      </div>
    </div>
  );
}
