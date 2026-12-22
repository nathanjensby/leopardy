import { useRef, useState } from "react";
import { Flex } from "theme-ui";
import { IQuestionMedia } from "../types/types";

const mediaStyle = {
  display: "block",
  maxWidth: "100%",
  maxHeight: "100%",
  objectFit: "contain" as const,
};

const QuestionMedia = ({ media }: { media: IQuestionMedia }) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);

  const togglePlay = () => {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) {
      void video.play();
    } else {
      video.pause();
    }
  };

  return (
    <Flex
      sx={{
        justifyContent: "center",
        alignItems: "center",
        height: "100%",
        minHeight: 0,
        overflow: "hidden",
      }}
    >
      {media.type === "image" ? (
        <img src={media.src} alt={media.alt ?? ""} style={mediaStyle} />
      ) : (
        <button
          type="button"
          onClick={togglePlay}
          aria-label={`${isPlaying ? "Pause" : "Play"} video${
            media.alt ? `: ${media.alt}` : ""
          }`}
          style={{
            position: "relative",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            maxWidth: "100%",
            maxHeight: "100%",
            padding: 0,
            border: "none",
            background: "none",
            cursor: "pointer",
          }}
        >
          <video
            ref={videoRef}
            src={media.src}
            playsInline
            preload="metadata"
            onPlay={() => setIsPlaying(true)}
            onPause={() => setIsPlaying(false)}
            onEnded={() => setIsPlaying(false)}
            style={mediaStyle}
          />
          {!isPlaying && (
            <Flex
              aria-hidden
              sx={{
                position: "absolute",
                inset: 0,
                justifyContent: "center",
                alignItems: "center",
                fontSize: "clamp(48px, 8vw, 160px)",
                color: "white",
                textShadow: "4px 4px 0 black",
                pointerEvents: "none",
              }}
            >
              ▶
            </Flex>
          )}
        </button>
      )}
    </Flex>
  );
};

export default QuestionMedia;
