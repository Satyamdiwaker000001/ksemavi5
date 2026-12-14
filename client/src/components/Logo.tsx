import Image from "next/image";
import K5Logo from "@/assets/K5_logo.png";

export function Logo({ className = "h-8 w-auto" }: { className?: string }) {
  return (
    <Image
      src={K5Logo}
      alt="Ksemavi5"
      priority
      className={`object-contain select-none ${className}`}
    />
  );
}
