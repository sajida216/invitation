/** The gold rose wax seal (your artwork) used for the small seals on the envelope and the details card. */
export default function WaxSeal({ size = 64, className = '', style }) {
  const dim = typeof size === 'number' ? `${size}px` : size;
  return (
    <img
      src="/img/seal-gold.webp"
      alt=""
      draggable="false"
      className={`select-none ${className}`}
      style={{
        width: dim, height: dim, objectFit: 'contain',
        filter: 'drop-shadow(0 4px 6px rgba(42,6,16,.5))',
        ...style,
      }}
    />
  );
}
