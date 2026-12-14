"use client";

import { useState } from "react";
import { Arrow, Ganesh, Rose } from "./Ornaments";
import { address, mapLink } from "@/lib/data";

export function Reception() {
  return (
    <section
      className="reception-section reveal-section"
      aria-label="Grand reception"
    >
      <div className="reception-card">
        <span className="reception-rose rose-a" aria-hidden="true">
          <Rose tone="blush" />
        </span>
        <span className="reception-rose rose-b" aria-hidden="true">
          <Rose />
        </span>
        <div className="sparkles" aria-hidden="true">
          <span style={{ left: "14%", top: "22%", animationDelay: "0s" }} />
          <span
            style={{
              left: "26%",
              top: "68%",
              animationDelay: ".9s",
              width: 3,
              height: 3,
            }}
          />
          <span style={{ left: "46%", top: "14%", animationDelay: "1.6s" }} />
          <span
            style={{
              left: "63%",
              top: "80%",
              animationDelay: ".4s",
              width: 3,
              height: 3,
            }}
          />
          <span style={{ left: "78%", top: "28%", animationDelay: "2.1s" }} />
          <span
            style={{
              left: "86%",
              top: "62%",
              animationDelay: "1.2s",
              width: 3,
              height: 3,
            }}
          />
          <span style={{ left: "38%", top: "88%", animationDelay: "2.6s" }} />
          <span
            style={{
              left: "8%",
              top: "52%",
              animationDelay: "1.9s",
              width: 3,
              height: 3,
            }}
          />
        </div>
        <div className="reception-inner">
          <Ganesh />
          <p className="eyebrow">The celebration</p>
          <h2>Grand Reception</h2>
          <p className="reception-script">Ek shaam, jo yaad rahegi</p>
          <span className="reception-rule" aria-hidden="true">
            <i />
            <b />
            <i />
          </span>
          <p className="reception-date">Monday, 18 January 2027</p>
          <p className="reception-note">Mangli Lake Farm · Nagpur</p>
          <p className="reception-families">
            With love, the Shahu &amp; Jais families
          </p>
        </div>
      </div>
    </section>
  );
}

const mapSvg = (
  <svg
    viewBox="0 0 640 400"
    role="img"
    aria-label="Illustrated map showing the route to Mangli Lake Farm"
  >
    <defs>
      <linearGradient id="mapGround" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#f7eedd" />
        <stop offset="100%" stopColor="#f1e4cf" />
      </linearGradient>
      <pattern
        id="mapDots"
        width="22"
        height="22"
        patternUnits="userSpaceOnUse"
      >
        <circle cx="1.4" cy="1.4" r="1" fill="#d9c4a4" opacity=".55" />
      </pattern>
    </defs>
    <rect width="640" height="400" fill="url(#mapGround)" />
    <rect width="640" height="400" fill="url(#mapDots)" opacity=".5" />
    <path
      d="M-10 300c46-46 96-58 152-32 52 24 78 22 118-10 46-38 100-44 154-14 48 26 92 24 236-22v198H-10Z"
      fill="#eddbd0"
    />
    <path
      d="M-10 300c46-46 96-58 152-32 52 24 78 22 118-10 46-38 100-44 154-14 48 26 92 24 236-22"
      fill="none"
      stroke="#dcc0b2"
      strokeWidth="1.4"
    />
    <path
      d="M-10 322c54-40 102-48 156-22 50 24 84 20 122-10"
      fill="none"
      stroke="#d8c7b0"
      strokeWidth=".8"
      strokeDasharray="2 6"
    />
    <g className="map-blocks">
      <rect
        x="40"
        y="40"
        width="78"
        height="54"
        rx="4"
        fill="#faf2e4"
        stroke="#e4d3b7"
      />
      <rect
        x="134"
        y="30"
        width="56"
        height="40"
        rx="3"
        fill="#faf2e4"
        stroke="#e4d3b7"
      />
      <rect
        x="70"
        y="188"
        width="66"
        height="42"
        rx="3"
        fill="#faf2e4"
        stroke="#e4d3b7"
      />
      <rect
        x="248"
        y="88"
        width="88"
        height="58"
        rx="4"
        fill="#faf2e4"
        stroke="#e4d3b7"
      />
      <rect
        x="366"
        y="46"
        width="72"
        height="46"
        rx="3"
        fill="#faf2e4"
        stroke="#e4d3b7"
      />
      <rect
        x="508"
        y="206"
        width="76"
        height="52"
        rx="4"
        fill="#faf2e4"
        stroke="#e4d3b7"
      />
      <rect
        x="250"
        y="270"
        width="60"
        height="38"
        rx="3"
        fill="#faf2e4"
        stroke="#e4d3b7"
      />
      <rect
        x="424"
        y="246"
        width="50"
        height="34"
        rx="3"
        fill="#faf2e4"
        stroke="#e4d3b7"
      />
      <rect
        x="544"
        y="92"
        width="58"
        height="40"
        rx="3"
        fill="#faf2e4"
        stroke="#e4d3b7"
      />
    </g>
    <g fill="#c9d3b4" opacity=".8">
      <circle cx="230" cy="60" r="4.5" />
      <circle cx="240" cy="68" r="3.5" />
      <circle cx="220" cy="70" r="3" />
      <circle cx="596" cy="176" r="5" />
      <circle cx="606" cy="166" r="3.5" />
      <circle cx="48" cy="256" r="4" />
      <circle cx="58" cy="264" r="3" />
    </g>
    <path
      className="map-road"
      d="M-20 116c96 18 148 54 216 66 70 12 120-8 196 8 62 14 124 64 268 46"
    />
    <path
      className="map-road-thin"
      d="M-20 122c96 18 148 54 216 66 70 12 120-8 196 8 62 14 124 64 268 46"
      opacity=".8"
    />
    <path
      className="map-road"
      d="M118 420c22-84 62-126 104-158 38-28 56-58 62-104"
    />
    <path
      className="map-road-thin"
      d="M126 420c22-84 62-126 104-158 38-28 56-58 62-104"
      opacity=".7"
    />
    <path
      className="map-route"
      d="M128 346c34-26 54-20 84-46 26-22 34-42 68-50 30-8 54 16 84 8 26-7 38-32 62-40"
    />
    <circle
      cx="128"
      cy="346"
      r="5"
      fill="#b98a3e"
      stroke="#fbf6ee"
      strokeWidth="2"
    />
    <g className="map-pin" transform="translate(466 176)">
      <circle className="map-pulse" r="26" />
      <path d="M0-30c-18 0-31 13-31 30 0 22 31 54 31 54S31 22 31 0C31-17 18-30 0-30z" />
      <circle r="10" />
      <circle r="4" fill="#6e1f2f" />
    </g>
    <text className="map-labels" x="46" y="344" transform="rotate(-14 46 344)">
      MANGLI LAKE
    </text>
    <text className="map-labels" x="430" y="316">
      UMRED ROAD
    </text>
    <text className="map-labels" x="536" y="60">
      NAGPUR
    </text>
    <g transform="translate(596 348)" opacity=".6">
      <circle r="15" fill="none" stroke="#a5846d" strokeWidth=".8" />
      <path d="M0-11 4 2 0 0-4 2Z" fill="#8a6428" />
      <text x="-3.4" y="8" fontSize="5" fill="#8a6428" fontFamily="Montserrat">
        N
      </text>
    </g>
    <g transform="translate(28 372)" opacity=".55">
      <path d="M0 0h44" stroke="#8a6428" strokeWidth="1" />
      <path d="M0-3v6M22-3v6M44-3v6" stroke="#8a6428" strokeWidth="1" />
      <text
        x="46"
        y="3"
        fontSize="6"
        letterSpacing="2"
        fill="#8a6428"
        fontFamily="Montserrat"
      >
        500 M
      </text>
    </g>
  </svg>
);

export function Location() {
  const [copied, setCopied] = useState(false);
  const [status, setStatus] = useState("");

  const copyAddress = async () => {
    try {
      await navigator.clipboard.writeText(address);
      setCopied(true);
      setStatus("Address copied — see you there");
      window.setTimeout(() => {
        setCopied(false);
        setStatus("");
      }, 2600);
    } catch {
      const area = document.createElement("textarea");
      area.value = address;
      area.style.position = "fixed";
      area.style.opacity = "0";
      document.body.appendChild(area);
      area.select();
      try {
        document.execCommand("copy");
        setCopied(true);
        setStatus("Address copied — see you there");
      } catch {
        setStatus("Please select the address above to copy");
      }
      document.body.removeChild(area);
      window.setTimeout(() => {
        setCopied(false);
        setStatus("");
      }, 2600);
    }
  };

  return (
    <section className="location-section reveal-section" id="location">
      <div className="section-title">
        <p className="eyebrow">The venue</p>
        <h2>Find Your Way</h2>
        <p className="section-note">Safar yahin se shuru hota hai</p>
      </div>

      <div className="location-card">
        <div className="map-art">
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3953.154591138717!2d79.21101877541686!3d20.98537008926737!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bd4b06250837d09%3A0x1e737c4de53c6add!2sMangli%20Lake%20Farm!5e1!3m2!1sen!2sin!4v1797252632977!5m2!1sen!2sin"
            width="600"
            height="450"
            title="Map showing Mangli Lake Farm"
            style={{ border: 0 }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="strict-origin-when-cross-origin"
          />
        </div>
        <div className="map-detail">
          <div className="map-address">
            <span className="map-pin-small" aria-hidden="true">
              <svg viewBox="0 0 24 24">
                <path d="M12 22s7-7.1 7-13a7 7 0 1 0-14 0c0 5.9 7 13 7 13Z" />
                <circle cx="12" cy="9" r="2.25" fill="currentColor" />
              </svg>
            </span>
            <span>
              <strong>Mangli Lake Farm</strong>
              <small>
                Beside Mangli Lake, Near Champa,
                <br />
                Umred Road, Nagpur,
                <br />
                Maharashtra 441204
              </small>
            </span>
          </div>
          <div className="location-actions">
            <a
              className="gold-button"
              href={mapLink}
              target="_blank"
              rel="noreferrer"
            >
              Get directions <Arrow external />
            </a>
            <button
              className="outline-button"
              onClick={copyAddress}
              aria-live="polite"
            >
              {copied ? "Address copied" : "Copy address"}
            </button>
          </div>
          <p className="copy-note" aria-live="polite">
            {status || "18 January 2027 · Mangli Lake Farm, Nagpur"}
          </p>
        </div>
      </div>
    </section>
  );
}

export function Closing() {
  return (
    <footer className="closing-section">
      <Ganesh />
      <p className="eyebrow">Aashirvaad aur pyaar ke saath</p>
      <h2>
        We can&rsquo;t wait
        <br />
        to celebrate with you
      </h2>
      <p className="closing-hinglish">
        Aapka saath, hamari khushi ko poora karega
      </p>
      <span className="closing-rule" aria-hidden="true">
        <i />
        <b />
        <i />
      </span>
      <p className="families">
        With love,
        <br />
        <strong>the Shahu &amp; Jais families</strong>
      </p>
      <p className="footer-mono">S &amp; S</p>
      <p className="footer-names">
        Shreyas <span>&amp;</span> Saloni <i>·</i> 18 · 01 · 2027
      </p>
    </footer>
  );
}
