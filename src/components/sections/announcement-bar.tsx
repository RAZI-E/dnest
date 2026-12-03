import Link from "next/link";
import { homepageCopy } from "@/lib/homepage-copy";

export function AnnouncementBar() {
  return (
    <aside
      aria-label="Announcement"
      className="bg-[#101114] text-[#F5F0E8] py-2 px-3 sm:px-4 text-center text-xs font-medium tracking-wide border-b border-white/10"
    >
      <Link
        href="/shop"
        className="animate-hero-text inline-flex items-center justify-center gap-2 hover:text-[#DCE7F2] transition-colors truncate max-w-full text-[11px] sm:text-xs"
      >
        <span>{homepageCopy.announcementBar}</span>
      </Link>
    </aside>
  );
}
