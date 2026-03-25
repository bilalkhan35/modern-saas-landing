import React from "react";
import { Container } from "./ui/Container";

const logos = [
  { name: "Acme Corp", className: "font-bold text-xl" },
  { name: "Quantum", className: "font-bold text-xl" },
  { name: "Echo", className: "font-bold text-xl" },
  { name: "Celestial", className: "font-bold text-xl" },
  { name: "Pulse", className: "font-bold text-xl" },
  { name: "Apex", className: "font-bold text-xl" },
  { name: "Acme Corp", className: "font-bold text-xl" }, // Duplicate for loop
  { name: "Quantum", className: "font-bold text-xl" },
  { name: "Echo", className: "font-bold text-xl" },
  { name: "Celestial", className: "font-bold text-xl" },
  { name: "Pulse", className: "font-bold text-xl" },
  { name: "Apex", className: "font-bold text-xl" },
];

export function LogoTicker() {
  return (
    <div className="py-10 bg-slate-900 border-y border-white/5 overflow-hidden">
      <Container>
        <div className="flex items-center gap-16 overflow-hidden `mask-[linear-gradient(to_right,transparent,black_20%,black_80%,transparent)]`">
          <div className="flex gap-16 pr-16 animate-infinite-scroll flex-nowrap whitespace-nowrap">
            {logos.map((logo, index) => (
              <div
                key={index}
                className="flex items-center gap-2 group cursor-default"
              >
                <span
                  className={`text-slate-500 group-hover:text-white transition-colors duration-300 ${logo.className}`}
                >
                  {logo.name}
                </span>
              </div>
            ))}
          </div>
          <div
            className="flex gap-16 pr-16 animate-infinite-scroll flex-nowrap whitespace-nowrap"
            aria-hidden="true"
          >
            {logos.map((logo, index) => (
              <div
                key={index}
                className="flex items-center gap-2 group cursor-default"
              >
                <span
                  className={`text-slate-500 group-hover:text-white transition-colors duration-300 ${logo.className}`}
                >
                  {logo.name}
                </span>
              </div>
            ))}
          </div>
        </div>
      </Container>
    </div>
  );
}
