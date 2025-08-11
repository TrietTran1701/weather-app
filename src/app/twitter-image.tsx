import { ImageResponse } from 'next/og';
import { siteConfig } from '@/config/site';

export const runtime = 'edge';
export const alt = 'Weather App - Accurate weather forecasts';
export const size = {
  width: 1200,
  height: 600,
};
export const contentType = 'image/png';

export default async function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          background: 'linear-gradient(90deg, #4f46e5 0%, #06b6d4 100%)',
          width: '100%',
          height: '100%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '60px',
          fontFamily: 'system-ui, sans-serif',
        }}
      >
        {/* Left side - Content */}
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            flex: 1,
          }}
        >
          <div
            style={{
              fontSize: '56px',
              fontWeight: 'bold',
              color: 'white',
              marginBottom: '20px',
              textShadow: '0 4px 6px rgba(0, 0, 0, 0.3)',
            }}
          >
            {siteConfig.name}
          </div>
          
          <div
            style={{
              fontSize: '24px',
              color: 'rgba(255, 255, 255, 0.9)',
              lineHeight: 1.4,
              maxWidth: '600px',
              textShadow: '0 2px 4px rgba(0, 0, 0, 0.3)',
            }}
          >
            Real-time weather data and 5-day forecasts for any location
          </div>
          
          <div
            style={{
              display: 'flex',
              gap: '30px',
              marginTop: '30px',
              fontSize: '16px',
              color: 'rgba(255, 255, 255, 0.8)',
            }}
          >
            <div>🌡️ Live Data</div>
            <div>📱 Mobile Friendly</div>
            <div>🚀 Fast & Accurate</div>
          </div>
        </div>
        
        {/* Right side - Weather visualization */}
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            background: 'rgba(255, 255, 255, 0.1)',
            borderRadius: '20px',
            padding: '40px',
            margin: '0 0 0 40px',
            border: '1px solid rgba(255, 255, 255, 0.2)',
          }}
        >
          <div style={{ fontSize: '80px', marginBottom: '10px' }}>⛅</div>
          <div
            style={{
              fontSize: '32px',
              fontWeight: 'bold',
              color: 'white',
              marginBottom: '8px',
            }}
          >
            24°C
          </div>
          <div
            style={{
              fontSize: '18px',
              color: 'rgba(255, 255, 255, 0.8)',
            }}
          >
            Partly Cloudy
          </div>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}