import '@/styles/globals.css';
import type { AppProps } from 'next/app';
import { GoogleAnalytics } from '@next/third-parties/google';
import { GoatCounter } from '@/components/GoatCounter';
import { isDesignPreview } from '@/utils/designPreview';

export default function App({ Component, pageProps, router }: AppProps) {
  if (process.env.NODE_ENV === 'development') {
    process.env.NEXT_PUBLIC_SHOW_TOOLS = 'true';
  }

  if (isDesignPreview(router.pathname)) {
    return <Component {...pageProps} />;
  }

  return (
    <>
      <Component {...pageProps} />
      <GoogleAnalytics gaId={process.env.NEXT_PUBLIC_GA_ID || ''} />
      <GoatCounter />
    </>
  );
}
