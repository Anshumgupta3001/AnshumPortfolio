import { useRef } from "react";
import useMagnetic from "../../hooks/useMagnetic";

// Wraps its content in an element that leans toward the cursor (max `strength` px).
export default function Magnetic({ as: Tag = "span", strength = 8, duration = 0.3, className = "", children, ...rest }) {
  const ref = useRef(null);
  useMagnetic(ref, { strength, duration });
  return (
    <Tag ref={ref} className={className} {...rest}>
      {children}
    </Tag>
  );
}
