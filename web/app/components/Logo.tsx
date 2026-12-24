import React from 'react';

export function Logo(props: React.ComponentPropsWithoutRef<'img'>) {
  return (
    <img
      src="/images/tosbuddy-logo-wordmark--light.svg"
      alt="TOS Buddy"
      width={422}
      height={98}
      {...props}
    />
  );
}