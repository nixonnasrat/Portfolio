import React, { useState } from "react";
import { Layers } from "lucide-react";
const range = (n) => Array.from({ length: n }, (_, i) => i);
export default function Board() {
  const [split, set] = useState(false);
  return (
    <div className={"board " + (split ? "split" : "")}>
      <svg
        viewBox="0 0 520 430"
        aria-label="Interactive illustration of a microcontroller with gold contacts and a green circuit board"
        role="img"
      >
        <defs>
          <linearGradient id="pcb" x2="1" y2="1">
            <stop stopColor="#36846a" />
            <stop offset="1" stopColor="#0c4336" />
          </linearGradient>
          <linearGradient id="chip" x2=".8" y2="1">
            <stop stopColor="#354443" />
            <stop offset="1" stopColor="#15211f" />
          </linearGradient>
          <filter id="blur" x="-50%" y="-60%" width="200%" height="240%">
            <feGaussianBlur stdDeviation="13" />
          </filter>
          <g id="pins">
            {range(12).map((i) => (
              <g key={i} transform={"translate(" + (84 + i * 12) + " 57)"}>
                <rect width="7" height="24" rx="2" fill="#956533" />
                <rect width="7" height="19" rx="2" y="-3" fill="#ffda94" />
                <path d="M0 2H7" stroke="#fff3c9" strokeWidth="3" />
              </g>
            ))}
          </g>
        </defs>
        <g transform="matrix(.78 .44 -.78 .44 260 103)">
          <rect
            x="8"
            y="15"
            width="300"
            height="300"
            rx="25"
            fill="#12372a"
            opacity=".32"
            filter="url(#blur)"
          />
        </g>
        <g transform="matrix(.78 .44 -.78 .44 260 75)">
          <rect y="12" x="12" width="300" height="300" rx="20" fill="#0c3229" />
          <rect y="6" x="6" width="300" height="300" rx="20" fill="#c59b54" />
          <rect
            width="300"
            height="300"
            rx="20"
            fill="url(#pcb)"
            stroke="#54a185"
            strokeWidth="2"
          />
          {range(4).map((k) => (
            <g key={k} transform={"rotate(" + k * 90 + " 150 150)"}>
              <circle cx="23" cy="23" r="11" fill="#efc783" />
              <circle cx="23" cy="23" r="7" fill="#142f27" />
              {range(12).map((i) => {
                let x = 87 + i * 12,
                  b = x + (i - 5) * 5,
                  y = 18 + (i % 3) * 6;
                return (
                  <g key={i}>
                    <path
                      d={
                        "M" +
                        x +
                        " 83V" +
                        (55 + (i % 3) * 5) +
                        "L" +
                        b +
                        " 39V" +
                        y
                      }
                      stroke={i % 3 ? "#87bda0" : "#f0c074"}
                      strokeWidth="1.65"
                      fill="none"
                    />
                    <circle cx={b} cy={y} r="3" fill="#f7d494" />
                  </g>
                );
              })}
              {range(3).map((i) => (
                <g key={i} transform={"translate(27 " + (42 + i * 11) + ")"}>
                  <rect width="25" height="7" fill="#dfd6b8" />
                  <rect x="5" width="15" height="7" fill="#23342e" />
                </g>
              ))}
              <path
                d="M66 105V66H105"
                fill="none"
                stroke="#b5ddbd"
                strokeWidth="2"
              />
            </g>
          ))}
          <rect x="83" y="83" width="134" height="134" fill="#133c31" />
          {range(9).map((i) =>
            range(9).map((j) => (
              <circle
                key={i + "-" + j}
                cx={94 + i * 14}
                cy={94 + j * 14}
                r="3"
                fill="#e9bd6e"
              />
            )),
          )}
          <text
            x="114"
            y="292"
            fill="#e0efcb"
            fontFamily="monospace"
            fontSize="10"
          >
            NN • REV 01
          </text>
          <g className="processor">
            {range(4).map((i) => (
              <use
                key={i}
                href="#pins"
                transform={"rotate(" + 90 * i + " 150 150)"}
              />
            ))}
            <rect
              x="74"
              y="74"
              width="152"
              height="152"
              rx="9"
              fill="#0d1615"
            />
            <rect
              x="62"
              y="62"
              width="152"
              height="152"
              rx="9"
              fill="url(#chip)"
              stroke="#53625c"
              strokeWidth="2"
            />
            <rect
              x="70"
              y="70"
              width="136"
              height="136"
              rx="6"
              fill="none"
              stroke="#55635c"
            />
            <circle cx="83" cy="83" r="4" fill="#ff8346" />
            <text
              x="138"
              y="151"
              textAnchor="middle"
              fontSize="62"
              fontFamily="Manrope Variable,sans-serif"
              letterSpacing="-5"
              fontWeight="800"
              fill="#f7f7eb"
            >
              NN
            </text>
            <text
              x="138"
              y="173"
              textAnchor="middle"
              fontSize="10"
              fontFamily="monospace"
              fill="#c5d2c8"
            >
              BRISBANE • AU
            </text>
          </g>
        </g>
      </svg>
      <button
        className="layer"
        aria-pressed={split}
        onClick={() => set(!split)}
      >
        <Layers size={14} />
        {split ? "Assemble board" : "Separate layers"}
      </button>
    </div>
  );
}
