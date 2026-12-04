'use client';
import { useEffect } from 'react';

// hides the site header, footer, progress bar and page background while this page is open
// (the matching CSS is "body.chrome-off ..." in globals.css)
export default function useHideChrome() {
  useEffect(() => {
    document.body.classList.add('chrome-off');
    return () => document.body.classList.remove('chrome-off');
  }, []);
}