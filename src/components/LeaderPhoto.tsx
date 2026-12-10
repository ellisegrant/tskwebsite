import Image from "next/image";
import { UserRound } from "lucide-react";
import type { Leader } from "@/data/leadership";

/** Portrait photo for a leader, or a neutral placeholder until one is added. */
export default function LeaderPhoto({ leader, sizes }: { leader: Leader; sizes: string }) {
  return (
    <div className="relative aspect-[4/5] bg-mist overflow-hidden">
      {leader.photo ? (
        <Image
          src={leader.photo}
          alt={`${leader.name}, ${leader.title}`}
          fill
          className="object-cover object-top"
          sizes={sizes}
        />
      ) : (
        <div className="absolute inset-0 flex items-center justify-center" aria-hidden="true">
          <UserRound size={72} strokeWidth={1} className="text-[#b9bdca]" />
        </div>
      )}
    </div>
  );
}
