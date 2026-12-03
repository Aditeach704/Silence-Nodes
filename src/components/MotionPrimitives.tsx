import { AnimatePresence, motion, useSpring, useTransform } from 'motion/react';
import { ReactNode, useEffect, useState } from 'react';

interface AnimatedPriceProps {
  value: number;
  prefix?: string;
  decimals?: number;
  className?: string;
}

export function AnimatedPrice({
  value,
  prefix = '$',
  decimals = 2,
  className = '',
}: AnimatedPriceProps) {
  const spring = useSpring(value, { stiffness: 180, damping: 24, mass: 0.6 });
  const display = useTransform(spring, (latest) => `${prefix}${latest.toFixed(decimals)}`);
  const [text, setText] = useState(`${prefix}${value.toFixed(decimals)}`);

  useEffect(() => {
    spring.set(value);
  }, [spring, value]);

  useEffect(() => {
    const unsubscribe = display.on('change', (v) => setText(v));
    return () => unsubscribe();
  }, [display]);

  return <span className={className}>{text}</span>;
}

interface SpotlightCardProps {
  children: ReactNode;
  className?: string;
  onClick?: () => void;
  disabled?: boolean;
  asButton?: boolean;
}

export function SpotlightCard({
  children,
  className = '',
  onClick,
  disabled = false,
  asButton = false,
}: SpotlightCardProps) {
  const [coords, setCoords] = useState({ x: 50, y: 50, active: false });

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setCoords({ x, y, active: true });
  };

  const handleMouseLeave = () => {
    setCoords((prev) => ({ ...prev, active: false }));
  };

  const spotlightStyle = {
    background: `radial-gradient(360px circle at ${coords.x}% ${coords.y}%, rgba(37, 99, 235, 0.14), transparent 70%)`,
  };

  if (asButton) {
    return (
      <motion.button
        type="button"
        disabled={disabled}
        onClick={onClick}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        whileHover={disabled ? undefined : { y: -3 }}
        whileTap={disabled ? undefined : { scale: 0.99 }}
        transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
        className={`relative overflow-hidden ${className}`}
      >
        <div
          className={`pointer-events-none absolute inset-0 transition-opacity duration-300 ${
            coords.active && !disabled ? 'opacity-100' : 'opacity-0'
          }`}
          style={spotlightStyle}
        />
        {children}
      </motion.button>
    );
  }

  return (
    <motion.div
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      whileHover={{ y: -3 }}
      transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
      className={`relative overflow-hidden ${className}`}
    >
      <div
        className={`pointer-events-none absolute inset-0 transition-opacity duration-300 ${
          coords.active ? 'opacity-100' : 'opacity-0'
        }`}
        style={spotlightStyle}
      />
      {children}
    </motion.div>
  );
}

interface ServiceBackdropProps {
  imageSrc: string;
  imageAlt: string;
  imageKey: string;
}

export function ServiceBackdrop({
  imageSrc,
  imageAlt,
  imageKey,
}: ServiceBackdropProps) {
  const [imgFailed, setImgFailed] = useState(false);

  useEffect(() => {
    setImgFailed(false);
  }, [imageSrc]);

  return (
    <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden bg-slate-950">
      {/* Fallback architectural cobalt mesh */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse at 20% 20%, rgba(29, 78, 216, 0.45), transparent 55%), radial-gradient(ellipse at 80% 80%, rgba(15, 23, 42, 0.9), #020617)',
        }}
      />

      {!imgFailed && (
        <AnimatePresence mode="sync">
          <motion.img
            key={imageKey}
            src={imageSrc}
            alt={imageAlt}
            referrerPolicy="no-referrer"
            onError={() => setImgFailed(true)}
            initial={{ opacity: 0, scale: 1.06 }}
            animate={{ opacity: 0.55, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
            className="absolute inset-0 w-full h-full object-cover"
          />
        </AnimatePresence>
      )}

      {/* Measured contrast scrim ensuring WCAG AA readability over service photography */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'linear-gradient(180deg, rgba(2, 6, 23, 0.72) 0%, rgba(2, 6, 23, 0.65) 45%, rgba(2, 6, 23, 0.90) 100%)',
        }}
      />
    </div>
  );
}
