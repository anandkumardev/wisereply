import Image from "next/image";
import Link from "next/link";

export function Logo() {
  return (
    <Link href="/" className="flex items-center gap-2 cursor-pointer">
      <Image
        src="/logo.png"
        alt="wisereply logo"
        width={34}
        height={34}
        className="object-contain rounded-sm"
        priority
      />
      <span className="text-2xl font-medium">WiseReply</span>
    </Link>
  );
}

export function LogoDark() {
  return (
    <Link href="/" className="flex items-center gap-2 cursor-pointer">
      <Image
        src="/logo-dark.png"
        alt="wisereply logo"
        width={28}
        height={28}
        className="object-contain rounded-sm"
        priority
      />
      <span className="text-xl text-white font-medium">WiseReply</span>
    </Link>
  );
}
