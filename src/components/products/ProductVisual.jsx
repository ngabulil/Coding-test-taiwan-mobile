import {
  BatteryCharging,
  Headphones,
  Keyboard,
  MonitorSpeaker,
  Mouse,
  Usb,
  Video,
  Watch,
} from 'lucide-react';

const productIcons = {
  battery: BatteryCharging,
  headphones: Headphones,
  keyboard: Keyboard,
  mouse: Mouse,
  speaker: MonitorSpeaker,
  usb: Usb,
  webcam: Video,
  watch: Watch,
};

export function ProductVisual({ product, compact = false }) {
  const Icon = productIcons[product.icon] ?? Headphones;

  return (
    <div
      className={`product-visual product-visual--${product.accent} ${
        compact ? 'product-visual--compact' : ''
      }`}
      aria-hidden="true"
    >
      <span className="product-visual__glow" />
      <Icon
        className="product-visual__icon"
        size={compact ? 27 : 68}
        strokeWidth={compact ? 1.7 : 1.25}
      />
      {!compact ? (
        <span className="product-visual__number">
          {String(product.id).padStart(2, '0')}
        </span>
      ) : null}
    </div>
  );
}
