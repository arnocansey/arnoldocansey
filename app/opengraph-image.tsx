import { ImageResponse } from 'next/og';
import { site } from '../lib/content';

export const size = {
  width: 1200,
  height: 630,
};

export const contentType = 'image/png';

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          display: 'flex',
          height: '100%',
          width: '100%',
          padding: '72px',
          background:
            'radial-gradient(circle at top left, rgba(251,191,36,0.35), transparent 30%), linear-gradient(180deg, #17120f 0%, #050505 100%)',
          color: 'white',
          flexDirection: 'column',
          justifyContent: 'space-between',
          fontFamily: 'sans-serif',
        }}
      >
        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          <div style={{ fontSize: 24, letterSpacing: '0.35em', textTransform: 'uppercase', color: '#fcd34d' }}>
            Selected work and product thinking
          </div>
          <div style={{ fontSize: 78, lineHeight: 1, maxWidth: 900 }}>
            {site.name}
          </div>
          <div style={{ fontSize: 34, color: '#e7dccd', maxWidth: 900 }}>
            {site.title}
          </div>
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 24, color: '#d6c8b8' }}>
          <span>{site.location}</span>
          <span>{site.email}</span>
        </div>
      </div>
    ),
    size
  );
}
