import Link from "next/link";
import { ArrowRight } from "lucide-react";

type MeltingChocolateButtonProps = {
  href: string;
  label: string;
  className?: string;
};

export function MeltingChocolateButton({
  href,
  label,
  className = "",
}: MeltingChocolateButtonProps) {
  return (
    <div className={`relative inline-flex w-full sm:w-auto pb-2 ${className}`}>
      <Link
        href={href}
        className="group relative inline-flex w-full sm:w-auto min-h-[50px] items-center justify-center gap-2.5 rounded-full bg-gradient-to-b from-[#6B3A34] via-[#542D29] to-[#3B1D1A] px-8 py-3 text-xs sm:text-sm font-semibold tracking-wider text-[#F5F0E8] shadow-[0_10px_24px_-6px_rgba(84,45,41,0.65),inset_0_1px_0_rgba(255,255,255,0.22)] transition-all duration-300 hover:brightness-110 hover:shadow-[0_14px_28px_-6px_rgba(84,45,41,0.75),inset_0_1px_0_rgba(255,255,255,0.28)] active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#542D29] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F5F0E8]"
      >
        {/* Subtle glossy cocoa highlight along top */}
        <span
          aria-hidden
          className="pointer-events-none absolute inset-x-4 top-1 h-1.5 rounded-full bg-gradient-to-r from-transparent via-white/20 to-transparent"
        />

        <span className="relative z-10">{label}</span>
        <ArrowRight className="relative z-10 h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />

        {/* Melting chocolate drips along the bottom edge */}
        <svg
          aria-hidden
          viewBox="0 0 220 22"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          preserveAspectRatio="none"
          className="pointer-events-none absolute left-5 right-5 -bottom-[11px] h-[13px] w-[calc(100%-2.5rem)] origin-top transition-transform duration-300 ease-out group-hover:scale-y-115 motion-reduce:group-hover:scale-y-100"
        >
          <path
            d="M0 0H220V2C210 2 206 10 200 10C194 10 190 2 180 2C168 2 164 17 156 17C148 17 144 2 132 2C120 2 117 9 110 9C103 9 100 2 88 2C74 2 70 20 61 20C52 20 48 2 35 2C25 2 22 11 16 11C10 11 6 2 0 2V0Z"
            fill="#3B1D1A"
          />
          <circle cx="61" cy="18" r="1.3" fill="#7D4942" opacity="0.55" />
          <circle cx="156" cy="15" r="1.1" fill="#7D4942" opacity="0.55" />
        </svg>
      </Link>
    </div>
  );
}
