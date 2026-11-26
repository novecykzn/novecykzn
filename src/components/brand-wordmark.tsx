import Image from "next/image";
import Link from "next/link";

type Props = {
  showTagline?: boolean;
  className?: string;
};

export function BrandWordmark({ showTagline = false, className = "" }: Props) {
  const height = showTagline ? 2.05 : 1.75;

  return (
    <Link
      href="/"
      className={`inline-flex min-w-0 items-center no-underline hover:opacity-85 focus:outline-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-[color:var(--color-focus)] ${className}`}
      aria-label="Novecy home"
    >
      <Image
        src="/novecylogo.png"
        alt="Novecy"
        width={showTagline ? 230 : 170}
        height={showTagline ? 106 : 40}
        priority
        className="h-auto w-auto max-w-[min(100%,14rem)] object-contain md:max-w-[15rem]"
        style={{ height: `${height}rem` }}
      />
    </Link>
  );
}
