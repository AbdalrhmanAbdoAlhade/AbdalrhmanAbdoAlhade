import React from 'react';

export function BrandMonogram({ className = 'w-9 h-7' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 64 42"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* First A - Crisp White */}
      <path
        d="M4 38L18.5 4H25.5L34 24.5H27.5L22 10.5L11.5 38H4Z"
        fill="#F4F6F8"
      />
      <path d="M13 25H26L23.5 30.5H10.5L13 25Z" fill="#F4F6F8" />
      {/* Second A - Electric Lime */}
      <path
        d="M27 38L41.5 4H48.5L61 38H53.5L45 13L34.5 38H27Z"
        fill="#B8F122"
      />
      <path d="M36 25.5H51L53 31H34L36 25.5Z" fill="#B8F122" />
    </svg>
  );
}

export function TechLogo({ id, className = 'w-6 h-6' }: { id: string; className?: string }) {
  switch (id) {
    case 'PHP':
      return (
        <svg viewBox="0 0 40 24" className={className} fill="none" aria-hidden="true">
          <ellipse cx="20" cy="12" rx="18" ry="10" fill="#777BB3" fillOpacity="0.22" stroke="#8892BF" strokeWidth="1.4" />
          <text
            x="20"
            y="15.5"
            textAnchor="middle"
            fill="#C7CEEA"
            fontSize="10"
            fontWeight="700"
            fontStyle="italic"
            fontFamily="system-ui, sans-serif"
          >
            php
          </text>
        </svg>
      );
    case 'Laravel':
      return (
        <svg viewBox="0 0 28 28" className={className} fill="none" aria-hidden="true">
          <path
            d="M5 7.5L10.5 4.5L16 7.5V14.5L21.5 11.5L25 13.5V19.5L16 24.5L5 18.5V7.5Z"
            stroke="#FF2D20"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
          <path d="M5 7.5L10.5 10.5L16 7.5M10.5 10.5V21.5M16 14.5L21.5 17.5M16 14.5V24.5" stroke="#FF2D20" strokeWidth="1.3" strokeLinejoin="round" />
        </svg>
      );
    case 'React':
      return (
        <svg viewBox="0 0 28 28" className={className} fill="none" aria-hidden="true">
          <circle cx="14" cy="14" r="2.3" fill="#61DAFB" />
          <ellipse cx="14" cy="14" rx="11" ry="4.3" stroke="#61DAFB" strokeWidth="1.4" />
          <ellipse cx="14" cy="14" rx="11" ry="4.3" stroke="#61DAFB" strokeWidth="1.4" transform="rotate(60 14 14)" />
          <ellipse cx="14" cy="14" rx="11" ry="4.3" stroke="#61DAFB" strokeWidth="1.4" transform="rotate(120 14 14)" />
        </svg>
      );
    case 'TypeScript':
      return (
        <svg viewBox="0 0 26 26" className={className} fill="none" aria-hidden="true">
          <rect x="2" y="2" width="22" height="22" rx="3.5" fill="#3178C6" />
          <path
            d="M7.5 12H13.5M10.5 12V20.5M15.8 19.6C16.5 20.1 17.5 20.4 18.4 20.4C19.8 20.4 20.6 19.7 20.6 18.7C20.6 17.8 20 17.3 18.6 16.7L17.9 16.4C16.6 15.9 15.9 15.1 15.9 13.9C15.9 12.6 17 11.7 18.6 11.7C19.5 11.7 20.3 11.9 20.9 12.3M15.8 19.6L16.3 18.2"
            stroke="#FFFFFF"
            strokeWidth="1.7"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case 'MySQL':
      return (
        <svg viewBox="0 0 28 28" className={className} fill="none" aria-hidden="true">
          <path
            d="M5 18C7 12.5 12 8.5 18 8.5C20.5 8.5 22.5 9.8 23.5 11.5C21.5 11.2 19.8 12 19 13.5C20.5 14.5 21.8 16.2 22 18.5C19.5 17.2 17.5 17.4 15.5 18.5C13.5 19.5 11 20 8.5 19.5L5 18Z"
            stroke="#00A6D6"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
          <circle cx="17.5" cy="11.5" r="1" fill="#F29111" />
        </svg>
      );
    case 'Docker':
      return (
        <svg viewBox="0 0 28 28" className={className} fill="none" aria-hidden="true">
          <path
            d="M3.5 15.5H23.5C23.5 19.5 19.8 22.5 13.5 22.5C7.2 22.5 3.5 19.5 3.5 15.5Z"
            fill="#2496ED"
            fillOpacity="0.88"
          />
          <path d="M23.5 15.5C25 14.8 26 13.4 25.8 12C24.5 12.2 23.5 13 23 14" stroke="#2496ED" strokeWidth="1.6" strokeLinecap="round" />
          <rect x="6" y="11.5" width="3" height="2.6" rx="0.4" fill="#2496ED" />
          <rect x="10" y="11.5" width="3" height="2.6" rx="0.4" fill="#2496ED" />
          <rect x="14" y="11.5" width="3" height="2.6" rx="0.4" fill="#2496ED" />
          <rect x="10" y="8" width="3" height="2.6" rx="0.4" fill="#2496ED" />
          <rect x="14" y="8" width="3" height="2.6" rx="0.4" fill="#2496ED" />
          <rect x="18" y="11.5" width="3" height="2.6" rx="0.4" fill="#2496ED" />
        </svg>
      );
    default:
      return null;
  }
}

export function SocialIcon({ name, className = 'w-4 h-4' }: { name: 'github' | 'linkedin' | 'whatsapp' | 'youtube' | 'x'; className?: string }) {
  switch (name) {
    case 'github':
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
          <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
        </svg>
      );
    case 'linkedin':
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
          <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
        </svg>
      );
    case 'whatsapp':
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
          <path d="M12.031 2c-5.516 0-9.969 4.453-9.969 9.969 0 1.766.469 3.484 1.344 5l-1.406 5.156 5.281-1.375c1.469.797 3.109 1.219 4.75 1.219 5.516 0 9.969-4.453 9.969-9.969S17.547 2 12.031 2zm5.813 14.125c-.25.703-1.438 1.344-2 1.422-.531.078-1.188.109-1.922-.125-.453-.141-1.031-.328-1.766-.656-3.094-1.344-5.109-4.469-5.266-4.672-.156-.203-1.266-1.688-1.266-3.219s.797-2.281 1.078-2.594c.281-.312.609-.391.813-.391.203 0 .406 0 .594.016.188.016.438-.078.688.516.25.609.859 2.094.938 2.25.078.156.125.344.031.547-.094.203-.141.328-.281.5-.141.172-.297.375-.422.5-.141.141-.297.297-.125.594.172.297.766 1.266 1.641 2.047 1.125 1 2.078 1.313 2.375 1.469.297.156.469.125.641-.078.172-.203.734-.859.938-1.156.203-.297.406-.25.672-.156.266.094 1.719.813 2.016.953.297.141.484.219.563.344.078.125.078.734-.172 1.438z" />
        </svg>
      );
    case 'x':
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
          <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
        </svg>
      );
    case 'youtube':
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
          <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
        </svg>
      );
  }
}
