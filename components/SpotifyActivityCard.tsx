import { CURRENT_TRACK } from "@/data/spotify";

export const SpotifyActivityCard = () => {
  return (
    <div className="relative w-full h-[80px]">
      <iframe
        src={CURRENT_TRACK.songUrl}
        className="w-full h-[80px]"
        style={{
          border: "none",
          display: "block",
          background: "transparent",
        }}
      />
    </div>
  );
};
