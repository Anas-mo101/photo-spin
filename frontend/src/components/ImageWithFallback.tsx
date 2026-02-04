import React, { useState } from 'react';

interface ImageWithFallbackProps {
  src: string;
  alt: string;
  fallback: React.ReactNode; // Component or JSX to display as fallback
  className?: string; // Optional styling
}

const ImageWithFallback: React.FC<ImageWithFallbackProps> = ({
  src,
  alt,
  fallback,
  className
}) => {
  const [hasError, setHasError] = useState(false);
  const [source, setSource] = useState(src);

  const attemptFixError = (src: string) => {
    if (src.includes(":") && src.startsWith("http")) {
      try {
        const url = new URL(src);
        if (url.port) {
          setSource(url.protocol + "//" + url.hostname + url.pathname + url.search + url.hash);
        }
      } catch (error) {
        setHasError(true)
      }
    }
    setHasError(true)
  };

  return (
    <>
      {!hasError ? (
        <img
          src={source}
          alt={alt}
          className={className}
          onError={() => attemptFixError(src)} // Trigger fallback on error
        />
      ) : (
        fallback
      )}
    </>
  );
};

export default ImageWithFallback;
