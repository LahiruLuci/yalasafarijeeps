import { MetadataRoute } from 'next';
import brandLogo from '@/public/images/logo-new.webp';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'Yala Safari Jeeps',
    short_name: 'Yala Safari',
    description: 'Premium Safari Experience in Yala National Park, Sri Lanka.',
    start_url: '/',
    display: 'standalone',
    background_color: '#1a1914',
    theme_color: '#D07A3F',
    icons: [
      {
        src: brandLogo.src,
        sizes: `${brandLogo.width}x${brandLogo.height}`,
        type: 'image/webp',
      },
    ],
  };
}
