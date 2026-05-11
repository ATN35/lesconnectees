import React from "react";

const styles = `
  .contact-btn {
    position: relative;
    display: inline-flex;
    align-items: center;
    gap: 14px;
    padding: 17px 42px;
    border: none;
    border-radius: 60px;
    background: #534AB7;
    color: #fff;
    font-size: 16px;
    font-weight: 500;
    font-family: inherit;
    cursor: pointer;
    overflow: hidden;
    transition: transform .25s cubic-bezier(.34,1.56,.64,1), background .3s;
  }
  .contact-btn:hover  { background: #3C3489; transform: translateY(-4px) scale(1.04); text-decoration: none; }
  a:hover .contact-btn, a:focus .contact-btn { text-decoration: none; }
  .contact-btn:active { transform: scale(.97); }
  .contact-btn .lbl   { position: relative; z-index: 1; letter-spacing: .01em; }

  .contact-pulse {
    position: absolute;
    inset: -3px;
    border-radius: 60px;
    border: 2px solid #7F77DD;
    opacity: 0;
    pointer-events: none;
    animation: contactPls 2.8s ease-out infinite;
  }
  .contact-pulse:nth-child(2) { animation-delay: 1s; }
  @keyframes contactPls {
    0%   { opacity: .5; inset: 0px; }
    100% { opacity: 0;  inset: -18px; }
  }

  .contact-env {
    display: block;
    flex-shrink: 0;
    position: relative;
    z-index: 1;
    overflow: visible;
  }

  .contact-env .env-flap {
    transform-origin: 50% 0;
    transition: transform .4s cubic-bezier(.34,1.56,.64,1);
  }
  .contact-btn:hover .env-flap {
    transform: rotateX(-160deg);
  }

  .contact-env .env-letter {
    transform-origin: 50% 100%;
    opacity: 0;
    transition: transform .45s cubic-bezier(.34,1.8,.64,1), opacity .3s;
  }
  .contact-btn:hover .env-letter {
    transform: translateY(-9px);
    opacity: 1;
  }

  .contact-env .env-lines line {
    opacity: 0;
    transform: translateX(-4px);
    transition: opacity .3s, transform .3s;
  }
  .contact-btn:hover .env-lines .l1 { opacity: 1; transform: translateX(0); }
  .contact-btn:hover .env-lines .l2 { opacity: 1; transform: translateX(0); transition-delay: .05s; }
  .contact-btn:hover .env-lines .l3 { opacity: 1; transform: translateX(0); transition-delay: .10s; }
`;

interface ContactButtonProps {
  /** Texte affiché dans le bouton */
  label?: string;
  /** Callback au clic */
  onClick?: () => void;
  /** Classe CSS additionnelle */
  className?: string;
}

const EnvelopeIcon: React.FC = () => (
  <svg
    className="contact-env"
    width="32"
    height="26"
    viewBox="0 0 32 26"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
  >
    <defs>
      <clipPath id="contactBodyClip">
        <rect x="1" y="6" width="30" height="19" rx="2.5" />
      </clipPath>
    </defs>

    {/* Corps */}
    <rect
      x="1" y="6" width="30" height="19" rx="2.5"
      fill="rgba(255,255,255,.15)"
      stroke="white"
      strokeWidth="1.5"
    />

    {/* Lignes de texte (visibles au survol) */}
    <g className="env-lines" clipPath="url(#contactBodyClip)">
      <line className="l1" x1="7"  y1="13"   x2="19" y2="13"   stroke="white" strokeWidth="1.3" strokeLinecap="round" />
      <line className="l2" x1="7"  y1="16.5" x2="17" y2="16.5" stroke="white" strokeWidth="1.3" strokeLinecap="round" />
      <line className="l3" x1="7"  y1="20"   x2="13" y2="20"   stroke="white" strokeWidth="1.3" strokeLinecap="round" />
    </g>

    {/* Lettre qui sort */}
    <g className="env-letter">
      <rect
        x="8" y="1" width="16" height="11" rx="1.5"
        fill="white"
        stroke="rgba(83,74,183,.3)"
        strokeWidth=".8"
      />
      <line x1="11" y1="4.5" x2="21" y2="4.5" stroke="#AFA9EC" strokeWidth="1" strokeLinecap="round" />
      <line x1="11" y1="7"   x2="19" y2="7"   stroke="#AFA9EC" strokeWidth="1" strokeLinecap="round" />
      <line x1="11" y1="9.5" x2="15" y2="9.5" stroke="#AFA9EC" strokeWidth="1" strokeLinecap="round" />
    </g>

    {/* Rabat */}
    <path
      className="env-flap"
      d="M1 6 Q1 6 16 16 Q31 6 31 6 L31 6.5 Q16 17 1 6.5 Z"
      fill="rgba(255,255,255,.22)"
      stroke="white"
      strokeWidth="1.5"
      strokeLinejoin="round"
    />
  </svg>
);

const ContactButton: React.FC<ContactButtonProps> = ({
  label = "Nous contacter",
  onClick,
  className = "",
}) => (
  <>
    <style>{styles}</style>
    <button
      className={`contact-btn ${className}`}
      onClick={onClick}
      type="button"
    >
      <span className="contact-pulse" aria-hidden="true" />
      <span className="contact-pulse" aria-hidden="true" />
      <EnvelopeIcon />
      <span className="lbl">{label}</span>
    </button>
  </>
);

export default ContactButton;