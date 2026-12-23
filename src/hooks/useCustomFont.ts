import { useEffect, useState } from 'react';

export function useCustomFont(fontUrl: string | null | undefined) {
  const [fontLoaded, setFontLoaded] = useState(false);
  const [fontFamily, setFontFamily] = useState<string | null>(null);

  useEffect(() => {
    if (!fontUrl) {
      setFontLoaded(false);
      setFontFamily(null);
      return;
    }

    // Extract font family name from Google Fonts URL
    const extractFontName = (url: string): string | null => {
      try {
        const match = url.match(/family=([^:&]+)/);
        if (match) {
          return (match[1] ?? '').replace(/\+/g, ' ');
        }
      } catch (e) {
        console.error('Error extracting font name:', e);
      }
      return null;
    };

    const loadFont = async () => {
      const existingLink = document.querySelector(`link[href="${fontUrl}"]`);
      
      if (!existingLink) {
        const link = document.createElement('link');
        link.href = fontUrl;
        link.rel = 'stylesheet';
        link.id = 'custom-font-link';
        
        // Remove any existing custom font link
        const oldLink = document.getElementById('custom-font-link');
        if (oldLink) {
          oldLink.remove();
        }
        
        document.head.appendChild(link);
        
        // Wait for the font to load
        await new Promise<void>((resolve) => {
          link.onload = () => resolve();
          link.onerror = () => resolve();
          // Fallback timeout
          setTimeout(resolve, 3000);
        });
      }
      
      const extractedFontName = extractFontName(fontUrl);
      if (extractedFontName) {
        setFontFamily(extractedFontName);
        setFontLoaded(true);
      }
    };

    loadFont();
  }, [fontUrl]);

  return { fontLoaded, fontFamily };
}

// Helper to load a custom font file (woff, woff2, ttf, otf)
export function useFontFile(fontFileUrl: string | null | undefined, fontName: string = 'CustomUploadedFont') {
  const [fontLoaded, setFontLoaded] = useState(false);

  useEffect(() => {
    if (!fontFileUrl) {
      setFontLoaded(false);
      return;
    }

    const loadFontFile = async () => {
      try {
        // Check if font face already exists
        const existingStyle = document.getElementById('custom-font-file-style');
        if (existingStyle) {
          existingStyle.remove();
        }

        // Determine font format from URL
        let format = 'woff2';
        if (fontFileUrl.endsWith('.woff')) format = 'woff';
        else if (fontFileUrl.endsWith('.ttf')) format = 'truetype';
        else if (fontFileUrl.endsWith('.otf')) format = 'opentype';

        const style = document.createElement('style');
        style.id = 'custom-font-file-style';
        style.textContent = `
          @font-face {
            font-family: '${fontName}';
            src: url('${fontFileUrl}') format('${format}');
            font-weight: normal;
            font-style: normal;
            font-display: swap;
          }
        `;
        document.head.appendChild(style);

        // Use FontFace API to ensure font is loaded
        const font = new FontFace(fontName, `url(${fontFileUrl})`);
        await font.load();
        document.fonts.add(font);
        
        setFontLoaded(true);
      } catch (error) {
        console.error('Error loading font file:', error);
        setFontLoaded(false);
      }
    };

    loadFontFile();
  }, [fontFileUrl, fontName]);

  return { fontLoaded, fontFamily: fontLoaded ? fontName : null };
}
