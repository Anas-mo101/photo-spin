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

  return (
    <>
      {!hasError ? (
        <img
          src={src}
          alt={alt}
          className={className}
          onError={() => setHasError(true)} // Trigger fallback on error
        />
      ) : (
        fallback
      )}
    </>
  );
};

export default ImageWithFallback;
