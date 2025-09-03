import { FaCircle } from "react-icons/fa";

export default function Billes({ size = 22, color = "#5db0ff", className = "" }) {
  return (
    <span className={`marble ${className}`} aria-label="bille">
      <FaCircle size={size} color={color} />
    </span>
  );
}
