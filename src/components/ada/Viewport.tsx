import React, { useEffect, useRef, useState } from 'react';

interface ViewportProps {
  title: string;
  url: string;
  mobile: boolean;
  interactive: boolean;
}

// Each design gets the same real viewport. Only the outside frame is scaled.
export default function Viewport({ title, url, mobile, interactive }: ViewportProps) {
  const box = useRef<HTMLDivElement>(null);
  const [{ width, height }, setSize] = useState({ width: 0, height: 0 });
  const [near, setNear] = useState(false);
  const frameWidth = mobile ? 390 : interactive ? 1200 : 1440;
  const scale = width / frameWidth;

  useEffect(() => {
    const node = box.current;
    if (!node) return;
    const size = new ResizeObserver(([{ contentRect }]) => setSize({ width: contentRect.width, height: contentRect.height }));
    const visibility = new IntersectionObserver(([entry]) => setNear(entry.isIntersecting), { rootMargin: '360px' });
    size.observe(node);
    visibility.observe(node);
    return () => { size.disconnect(); visibility.disconnect(); };
  }, []);

  return (
    <div className={`relative mx-auto overflow-hidden bg-[#ebece9] ${mobile ? 'aspect-[390/844] w-full max-w-[390px] rounded-xl' : interactive ? 'w-full h-[clamp(440px,calc(100dvh-248px),1150px)]' : 'aspect-[3/2] w-full'}`}
      ref={box} aria-hidden={!interactive} inert={!interactive}>
      {width > 0 && (near || interactive) && (
        <iframe key={`${url}-${interactive}`} src={url} title={title} tabIndex={interactive ? 0 : -1}
          width={frameWidth} height={Math.ceil(height / scale)} className="absolute left-0 top-0 origin-top-left border-0 bg-white"
          style={{ transform: `scale(${scale})` }} />
      )}
    </div>
  );
}
