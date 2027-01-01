type IconProps = {
  className?: string;
  variant?: "light" | "dark";
};

type LogoProps = {
  variant?: "light" | "dark";
  className?: string;
};

/**
 * Official Infragle geometric "A" monogram (transparent background).
 */
export function InfragleIcon({ className = "h-8 w-8", variant = "light" }: IconProps) {
  const mainFill = variant === "dark" ? "#FAFAFA" : "#141414";

  return (
    <svg
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Right diagonal leg */}
      <polygon points="38.5,8 60.5,8 92,92 70.5,92" fill={mainFill} />
      {/* Left diagonal leg (Burnt Orange) */}
      <polygon points="35.5,14.5 46.4,43 29,92 8,92" fill="#C84B17" />
      {/* Inner bottom chevron (Burnt Orange) */}
      <polygon points="50,56.5 65.5,92 55.5,92 50,78.5 44.5,92 34.5,92" fill="#C84B17" />
    </svg>
  );
}

/**
 * Official Infragle uppercase wordmark with signature burnt-orange double-chevron "A".
 * - variant="light": #141414 charcoal letters + #C84B17 accent A (for light surfaces)
 * - variant="dark":  #FAFAFA white letters + #C84B17 accent A (for dark surfaces)
 */
export function InfragleLogo({ variant = "light", className = "h-6 w-auto sm:h-7" }: LogoProps) {
  const letterFill = variant === "dark" ? "#FAFAFA" : "#141414";
  const accentRightLegFill = variant === "dark" ? "#FAFAFA" : "#C84B17";

  return (
    <svg
      viewBox="0 0 434 68"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      role="img"
      aria-label="Infragle"
    >
      {/* I */}
      <path d="M6 6H17V62H6V6Z" fill={letterFill} />

      {/* N */}
      <path d="M33 6H43.8L67.5 43.2V6H78V62H67.4L43.5 24.8V62H33V6Z" fill={letterFill} />

      {/* F */}
      <path d="M95 6H132V16H106V29.5H129V39.5H106V62H95V6Z" fill={letterFill} />

      {/* R */}
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M148 6H173.5C185.2 6 192.5 12.6 192.5 22.8C192.5 30.8 187.4 36.4 179.6 38.4L194.2 62H181.6L168.4 39.8H159V62H148V6ZM159 15.5V30.5H172.5C178.4 30.5 181.6 27.6 181.6 23C181.6 18.4 178.4 15.5 172.5 15.5H159Z"
        fill={letterFill}
      />

      {/* A — Signature Infragle Monogram */}
      {/* Right leg */}
      <polygon points="223.3,6 238,6 259,62 244.7,62" fill={accentRightLegFill} />
      {/* Left leg */}
      <polygon points="221.3,10.3 228.6,29.3 217,62 203,62" fill="#C84B17" />
      {/* Inner chevron */}
      <polygon points="231,38.3 241.3,62 234.7,62 231,53 227.3,62 220.7,62" fill="#C84B17" />

      {/* G */}
      <path
        d="M296.5 63.2C279.8 63.2 268.5 51.6 268.5 34C268.5 16.4 280.1 4.8 297.2 4.8C308.6 4.8 317.4 10.2 321.5 19.2L311.5 24C308.8 18.2 303.8 14.8 297.1 14.8C286.6 14.8 279.8 22.4 279.8 34C279.8 45.7 286.6 53.2 297.1 53.2C305.4 53.2 311.1 48.8 312.2 41.2H296.2V31.8H323.5V36.8C323.5 53.4 313.2 63.2 296.5 63.2Z"
        fill={letterFill}
      />

      {/* L */}
      <path d="M338 6H349V52H376V62H338V6Z" fill={letterFill} />

      {/* E */}
      <path d="M389 6H427V16H400V28.5H424V38.5H400V52H428V62H389V6Z" fill={letterFill} />
    </svg>
  );
}

export default InfragleLogo;
