import Image from "next/image";
import Link from "next/link";

type Props = {
  /** Kept for call-site compatibility; CI wordmark has no tagline. */
  showTagline?: boolean;
  variant?: "navy" | "reversed";
  className?: string;
  priority?: boolean;
};

export function BrandWordmark({
  showTagline: _showTagline = false,
  variant = "navy",
  className = "",
  priority = false,
}: Props) {
  const src =
    variant === "reversed"
      ? "/brand/novecy-wordmark-reversed.svg"
      : "/brand/novecy-wordmark.svg";

  return (
    <Link
      href="/"
      className={`inline-flex min-w-0 items-center no-underline hover:opacity-85 focus:outline-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-[color:var(--color-focus)] ${className}`}
      aria-label="Novecy home"
    >
      <Image
        src={src}
        alt="Novecy"
        width={200}
        height={40}
        priority={priority}
        unoptimized
        className="h-[1.75rem] w-auto max-w-[min(100%,12rem)] object-contain object-left md:h-[2.05rem]"
      />
    </Link>
  );
}
