'use client';

import { useEffect, useRef } from 'react';
import HCaptcha from '@hcaptcha/react-hcaptcha';

interface LazyHCaptchaProps {
  sitekey: string;
  size: 'normal' | 'compact';
  theme: 'light' | 'dark';
  resetTick: number;
  onVerify: (token: string) => void;
  onExpire: () => void;
  onError: () => void;
}

export function LazyHCaptcha({
  sitekey,
  size,
  theme,
  resetTick,
  onVerify,
  onExpire,
  onError,
}: LazyHCaptchaProps) {
  const captchaRef = useRef<HCaptcha | null>(null);

  useEffect(() => {
    if (resetTick > 0) {
      captchaRef.current?.resetCaptcha();
    }
  }, [resetTick]);

  return (
    <HCaptcha
      ref={captchaRef}
      sitekey={sitekey}
      size={size}
      reCaptchaCompat={false}
      theme={theme}
      onVerify={onVerify}
      onExpire={onExpire}
      onError={onError}
    />
  );
}
