import Image from "next/image";
import type { Profile } from "@/data/profile";

export default function ProfileHeader({ profile }: { profile: Profile }) {
  return (
    <header className="flex flex-col items-center text-center">
      <Image
        src={profile.imageUrl}
        alt={`${profile.name} 프로필 사진`}
        width={176}
        height={176}
        preload
        // placehold.co는 확장자 없는 SVG를 돌려주므로 최적화 없이 원본을 그대로 씁니다.
        unoptimized
        className="size-32 rounded-full object-cover shadow-[0_18px_40px_-12px_rgb(194_110_60/0.45),0_4px_10px_-4px_rgb(120_70_40/0.2)] ring-4 ring-white/80 sm:size-36"
      />
      <h1 className="mt-6 text-2xl font-bold tracking-tight text-stone-800">
        {profile.name}
      </h1>
      <p className="mt-2 max-w-xs text-[15px] leading-relaxed text-stone-500">
        {profile.bio}
      </p>
    </header>
  );
}
