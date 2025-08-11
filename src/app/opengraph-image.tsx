import { ImageResponse } from 'next/og';
import { siteConfig } from '@/config/site';

export const runtime = 'edge';
export const alt = 'Weather App - Get accurate weather forecasts';
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = 'image/png';

export default async function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
          width: '100%',
          height: '100%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          flexDirection: 'column',
          fontFamily: 'system-ui, sans-serif',
        }}
      >
        <div
          style={{
            background: 'rgba(255, 255, 255, 0.1)',
            backdropFilter: 'blur(10px)',
            borderRadius: '20px',
            padding: '60px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            flexDirection: 'column',
            textAlign: 'center',
            border: '1px solid rgba(255, 255, 255, 0.2)',
          }}
        >
          {/* Weather Icon */}
          <div
            style={{
              background: 'rgba(255, 255, 255, 0.2)',
              borderRadius: '50%',
              width: '120px',
              height: '120px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              marginBottom: '30px',
              fontSize: '60px',
            }}
          >
            ☀️
          </div>
          
          {/* Title */}
          <div
            style={{
              fontSize: '64px',
              fontWeight: 'bold',
              color: 'white',
              marginBottom: '20px',
              textShadow: '0 4px 6px rgba(0, 0, 0, 0.3)',
            }}
          >
            {siteConfig.name}
          </div>
          
          {/* Description */}
          <div
            style={{
              fontSize: '28px',
              color: 'rgba(255, 255, 255, 0.9)',
              maxWidth: '800px',
              lineHeight: 1.4,
              textAlign: 'center',
              textShadow: '0 2px 4px rgba(0, 0, 0, 0.3)',
            }}
          >
            Get accurate weather forecasts and current conditions for any location worldwide
          </div>
          
          {/* Features */}
          <div
            style={{
              display: 'flex',
              gap: '40px',
              marginTop: '40px',
              fontSize: '18px',
              color: 'rgba(255, 255, 255, 0.8)',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              🌡️ Current Weather
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              📅 5-Day Forecast
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              🌍 Global Coverage
            </div>
          </div>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}