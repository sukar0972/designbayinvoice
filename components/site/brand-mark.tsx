"use client";

import Image from "next/image";

type BrandMarkProps = {
  className?: string;
};

export function BrandMark({ className = "h-9 w-9" }: BrandMarkProps) {
  return (
    <div className={`relative shrink-0 ${className}`}>
      <Image
        alt="DesignBayInvoice logo"
        className="object-contain"
        fill
        priority
        unoptimized
        sizes="40px"
        src="/favicon.ico"
      />
    </div>
  );
}
