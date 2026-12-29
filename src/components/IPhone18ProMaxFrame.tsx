import type { CSSProperties } from "react";

interface IPhone18ProMaxFrameProps {
  src: string;
  alt: string;
  className?: string;
  imgClassName?: string;
  loading?: "eager" | "lazy";
  decoding?: "sync" | "async" | "auto";
  fetchPriority?: "high" | "low" | "auto";
  onLoad?: () => void;
  style?: CSSProperties;
}

/**
 * Wraps a mobile app screenshot in a machined iPhone 18 Pro Max titanium bezel
 * with left Action/Volume keys and right Power/Camera Control hardware buttons.
 */
export default function IPhone18ProMaxFrame({
  src,
  alt,
  className = "",
  imgClassName = "",
  loading = "eager",
  decoding = "async",
  fetchPriority,
  onLoad,
  style,
}: IPhone18ProMaxFrameProps) {
  return (
    <div
      className={`iphone-18-pm${className ? ` ${className}` : ""}`}
      data-device="iphone-18-pro-max"
      style={style}
    >
      <span className="iphone-18-pm-btn iphone-18-pm-action" aria-hidden="true" />
      <span className="iphone-18-pm-btn iphone-18-pm-vol-up" aria-hidden="true" />
      <span className="iphone-18-pm-btn iphone-18-pm-vol-down" aria-hidden="true" />
      <span className="iphone-18-pm-btn iphone-18-pm-power" aria-hidden="true" />
      <span className="iphone-18-pm-btn iphone-18-pm-camera" aria-hidden="true" />

      <div className="iphone-18-pm-inner">
        <img
          src={src}
          alt={alt}
          loading={loading}
          decoding={decoding}
          fetchPriority={fetchPriority}
          onLoad={onLoad}
          className={`iphone-18-pm-screen${imgClassName ? ` ${imgClassName}` : ""}`}
        />
      </div>
    </div>
  );
}
