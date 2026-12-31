import React from 'react';
import '../html/logo-cloud-grid.css';

export interface LogoItem {
  name: string;
  icon: string;
  weight?: string;
}

export interface LogoCloudGridProps {
  title?: string;
  subtitle?: string;
  logos?: LogoItem[];
  onLogoClick?: (name: string) => void;
  className?: string;
}

const DEFAULT_LOGOS: LogoItem[] = [
  { name: 'Google', icon: 'hi-google', weight: 'fw-semibold fs-lg' },
  { name: 'Apple', icon: 'hi-apple', weight: 'fw-semibold fs-lg' },
  { name: 'GitHub', icon: 'hi-github', weight: 'fw-bold fs-lg' },
  { name: 'Stripe', icon: 'hi-stripe', weight: 'fw-bold fs-lg' },
  { name: 'PayPal', icon: 'hi-paypal', weight: 'fw-bold fs-lg' },
  { name: 'LinkedIn', icon: 'hi-linkedin', weight: 'fw-semibold fs-lg' },
  { name: 'Meta', icon: 'hi-facebook', weight: 'fw-bold fs-lg' },
  { name: 'Instagram', icon: 'hi-instagram', weight: 'fw-semibold fs-lg' },
  { name: 'YouTube', icon: 'hi-youtube', weight: 'fw-bold fs-lg' },
  { name: 'X', icon: 'hi-twitter-x', weight: 'fw-semibold fs-lg' },
  { name: 'WhatsApp', icon: 'hi-whatsapp', weight: 'fw-semibold fs-lg' },
  { name: 'Telegram', icon: 'hi-telegram', weight: 'fw-semibold fs-lg' },
];

export function LogoCloudGrid({
  title = 'Trusted by these companies',
  subtitle = "Used by the world's leading teams & startups",
  logos = DEFAULT_LOGOS,
  onLogoClick,
  className = '',
}: LogoCloudGridProps) {
  return (
    <section className={`boodoo-logo-cloud py-5 ${className}`.trim()} aria-label={title}>
      <div className="container">
        <div className="text-center mb-3">
          <h2 className="fs-2xl fw-bold mb-0.5">{title}</h2>
          <p className="text-muted fs-sm mb-0"><span>{subtitle}</span></p>
        </div>

        <div className="row g-2 align-items-center justify-content-center text-center">
          {logos.map((logo) => (
            <div key={logo.name} className="col-6 col-md-4 col-lg-2">
              <div
                className={`boodoo-logo-cloud__item d-inline-flex align-items-center gap-0.5 ${logo.weight ?? 'fw-semibold fs-lg'}`}
                onClick={() => onLogoClick?.(logo.name)}
              >
                <i className={logo.icon} aria-hidden="true" />
                <span>{logo.name}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default LogoCloudGrid;
