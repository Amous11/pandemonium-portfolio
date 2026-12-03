import PropTypes from "prop-types";
import LazyLoad from "react-lazy-load";
import { Link } from "react-router-dom";
import { useEffect, useId, useRef, useState } from "react";
import { Button } from "react-bootstrap";
import vol from "../assets/mute.ico";
import { VideoLoader } from "./VideoLoader";
import { useMediaCarousel } from "./media-carousel-context";
import { pages } from "../site.js";

export function Media({
  src,
  thumbnail,
  images = [],
  autoPlay,
  insideGrid,
  path,
  volume,
  noMargin,
  muteButton,
  aspectRatio,
}) {
  const videoRef = useRef(null);
  const gallery = useMediaCarousel();
  const galleryId = useId();
  const [opacity, setOpacity] = useState(1);
  const [videoLoading, setVideoLoading] = useState(Boolean(autoPlay));
  const [muted, setMuted] = useState(muteButton);
  const isVideo =
    typeof src === "string" &&
    ["mp4", "mov", "webm"].some((extension) => src.endsWith(extension));
  const hasSlideshow = !isVideo && images.length > 1;
  const [activeImage, setActiveImage] = useState(0);

  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.volume = volume ? volume : 1;
    }
  }, [volume]);

  const isGalleryItem = Boolean(gallery) && !isVideo;
  const videoType = () => {
    if (src.endsWith("mov")) return "quicktime";
    else return src.substring(src.lastIndexOf(".") + 1).toLowerCase();
  };

  useEffect(() => {
    if (!hasSlideshow) return undefined;

    const interval = setInterval(() => {
      setActiveImage((current) => (current + 1) % images.length);
    }, 2500);

    return () => clearInterval(interval);
  }, [hasSlideshow, images.length]);

  const handleMouseEnter = () => {
    if (videoRef.current && !autoPlay) {
      setVideoLoading(true);
      setOpacity(0);
      const promise = videoRef.current.play();
      if (promise !== undefined) {
        promise.catch((error) => {
          console.log(error);
          setVideoLoading(false);
        });
      }
    }
  };

  const handleMouseLeave = () => {
    if (videoRef.current && !autoPlay) {
      setVideoLoading(false);
      setOpacity(1);
      const promise = videoRef.current.pause();
      if (promise !== undefined) {
        promise.catch((error) => console.log(error));
      }
    }
  };

  const handleMute = () => {
    if (videoRef.current) {
      videoRef.current.muted = !videoRef.current.muted;
      videoRef.current.controls = !videoRef.current.controls;
      setMuted(false);
    }
  };

  useEffect(() => {
    if (!gallery || isVideo) return undefined;
    return gallery.register(galleryId, { src });
  }, [gallery, galleryId, isVideo, src]);

  const handleGalleryOpen = () => gallery?.open(galleryId);
  const handleGalleryKeyDown = (event) => {
    if (event.target !== event.currentTarget) return;
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      handleGalleryOpen();
    }
  };

  const content = (
    <div
      className={`media-background d-flex align-items-stretch ${
        insideGrid || noMargin ? "" : "my-1"
      }${isGalleryItem ? " media-clickable" : ""}`}
      style={{
        width: "100%",
        height: aspectRatio ? "auto" : insideGrid ? "100%" : "100vh",
        aspectRatio,
      }}
      onMouseEnter={isVideo ? handleMouseEnter : undefined}
      onMouseLeave={isVideo ? handleMouseLeave : undefined}
      onClick={isGalleryItem ? handleGalleryOpen : undefined}
      onKeyDown={isGalleryItem ? handleGalleryKeyDown : undefined}
      role={isGalleryItem ? "button" : undefined}
      tabIndex={isGalleryItem ? 0 : undefined}
      aria-label={isGalleryItem ? "Open image gallery" : undefined}
    >
      <LazyLoad offset={300}>
        {isVideo ? (
          <>
            {videoLoading && <VideoLoader />}
            <video
              ref={videoRef}
              autoPlay={autoPlay}
              loop
              muted={volume ? false : true}
              onCanPlay={() => setVideoLoading(false)}
              onPlaying={() => setVideoLoading(false)}
              onError={() => setVideoLoading(false)}
            >
              <source src={src} type={`video/${videoType()}`} />
            </video>
          </>
        ) : hasSlideshow ? (
          <>
            {images.map((image, index) => (
              <img
                key={image}
                src={image}
                alt=""
                className="media-slideshow-image"
                style={{ opacity: activeImage === index ? 1 : 0 }}
              />
            ))}
          </>
        ) : (
          <img src={images[0] || src} alt="" />
        )}
      </LazyLoad>

      {thumbnail && !hasSlideshow && (
        <div className="media-overlay m-0 p-0">
          <LazyLoad offset={300}>
            <img src={thumbnail} style={{ opacity: opacity }} alt="" />
          </LazyLoad>
        </div>
      )}

      {muted && (
        <Button
          variant="link"
          className="mute-button m-4"
          aria-label="Toggle sound"
          onClick={(event) => {
            event.stopPropagation();
            handleMute();
          }}
        >
          <img src={vol} height={32} width={32} alt="" />
        </Button>
      )}
    </div>
  );

  return path ? (
    <Link to={path}>
      {pages[path] && <span className="visually-hidden">{pages[path].title}</span>}
      {content}
    </Link>
  ) : content;
}

Media.propTypes = {
  src: PropTypes.string,
  thumbnail: PropTypes.string,
  images: PropTypes.arrayOf(PropTypes.string),
  autoPlay: PropTypes.bool,
  insideGrid: PropTypes.bool,
  path: PropTypes.string,
  volume: PropTypes.number,
  noMargin: PropTypes.bool,
  muteButton: PropTypes.bool,
  aspectRatio: PropTypes.string,
};
