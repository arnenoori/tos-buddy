import React from 'react';

export function Logo(props: React.ComponentPropsWithoutRef<'img'>) {
  return (
    <img
      src="/images/tosbuddy-logo-wordmark--light.svg"
      alt="Tosbuddy Logo"
      width={478}
      height={178}
      {...props}
    />
  );
}