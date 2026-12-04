import Image from "next/image";
import type { VoiceUpdate } from "@/data/client-voices";
import { initials } from "@/components/client-voices/text";

/** The client photo, or their initials when there is none */
export default function VoiceAvatar({ v, size = 48 }: { v: VoiceUpdate; size?: number }) {
  if (v.profileImage) {
    return <Image src={v.profileImage} alt="" width={size} height={size} className="shrink-0 rounded-full object-cover object-[50%_20%]" style={{ width: size, height: size }} />;
  }
  return (
    <span
      aria-hidden
      className="flex shrink-0 items-center justify-center rounded-full bg-[#ECECE7] font-semibold text-[#141414]"
      style={{ width: size, height: size, fontSize: Math.round(size * 0.34) }}
    >
      {initials(v.clientName)}
    </span>
  );
}
