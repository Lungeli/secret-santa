import logo from "./christmas_logo.png";

export default function Logo({ size = 64, className = "" }) {
  // size sets the height; width follows the image's aspect ratio
  const width = Math.round((size * logo.width) / logo.height);
  // eslint-disable-next-line @next/next/no-img-element
  return <img src={logo.src} width={width} height={size} alt="Merry Christmas" className={`object-contain ${className}`} />;
}
