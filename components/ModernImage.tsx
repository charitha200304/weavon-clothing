'use client';

import { useEffect, useRef, useState } from 'react';
import Image, { type ImageProps } from 'next/image';

interface ModernImageProps extends Omit<ImageProps, 'onLoad' | 'onError'> {
  wrapperClassName?: string;
  shimmerDark?: boolean;
  noFade?: boolean;
}

/**
 * Responsive Next.js Image wrapper with clean placeholder
 * and optional smooth opacity reveal.
 */
export default function ModernImage({
  wrapperClassName = '',
  className = '',
  shimmerDark = false,
  noFade = false,
  alt,
  ...props
}: ModernImageProps) {
  const [loaded, setLoaded] = useState(noFade);
  const [errored, setErrored] = useState(false);
  const imgRef = useRef<HTMLImageElement | null>(null);

  useEffect(() => {
    if (noFade) {
      setLoaded(true);
      return;
    }
    if (imgRef.current?.complete && imgRef.current.naturalWidth > 0) {
      setLoaded(true);
    }
  }, [props.src, noFade]);

  return (
    <div
      className={`relative overflow-hidden ${props.fill ? 'h-full w-full' : ''} ${
        !loaded && !errored ? (shimmerDark ? 'bg-velvet' : 'bg-blush') : ''
      } ${wrapperClassName}`}
    >
      {errored ? (
        <div
          className={`flex h-full w-full items-center justify-center text-xs ${
            shimmerDark ? 'bg-velvet text-pearl/50' : 'bg-blush text-obsidian/50'
          }`}
        >
          Image unavailable
        </div>
      ) : (
        <Image
          {...props}
          ref={imgRef}
          alt={alt}
          onLoad={() => setLoaded(true)}
          onError={() => setErrored(true)}
          className={`${noFade ? '' : 'transition-opacity duration-500 ease-out'} ${
            loaded ? 'opacity-100' : 'opacity-0'
          } ${className}`}
        />
      )}
    </div>
  );
}
