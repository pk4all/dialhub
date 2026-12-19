"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { mountSolarSystem } from "./animation.js";

export default function SolarSystem() {
  const artRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!artRef.current) return;
    return mountSolarSystem(artRef.current);
  }, []);

  return (
    <div className="hero-art" ref={artRef} aria-label="Connected services: voice, cloud, network, CRM, WhatsApp marketing and IVR" role="img">
      <div className="orbit orbit-one" data-rotation="-26" />
      <div className="orbit orbit-two" data-rotation="40" />
      <div className="art-glow" />
      <div className="hub-core"><Image src="/dialhub-logo.png" width={230} height={139} alt="" className="hub-logo" /></div>
      <div className="orbit-node node-phone" data-orbit="one" data-angle="-1.5708" data-speed="0.28"><span>↗</span><small>VOICE</small></div>
      <div className="orbit-node node-cloud" data-orbit="one" data-angle="0.5236" data-speed="0.28"><span>☁</span><small>CLOUD</small></div>
      <div className="orbit-node node-whatsapp" data-orbit="one" data-angle="2.618" data-speed="0.28">
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20.3 11.8a8.2 8.2 0 0 1-12.2 7.1L4 20l1.2-3.8a8.2 8.2 0 1 1 15.1-4.4Z" /><path d="m9 8.5 1.4 2.5-.8 1c.8 1.5 1.7 2.4 3.3 3.1l1-1 2.5 1.1c-.3 1.5-1.2 2-2.5 1.6-3.9-1.2-6.2-3.6-7.1-6.5-.3-1 .5-1.8 2.2-1.8Z" /></svg>
        <small>WHATSAPP<br />MARKETING</small>
      </div>
      <div className="orbit-node node-network" data-orbit="two" data-angle="0" data-speed="-0.2"><span>⌘</span><small>NETWORK</small></div>
      <div className="orbit-node node-chat" data-orbit="two" data-angle="2.0944" data-speed="-0.2"><span>•••</span><small>CRM</small></div>
      <div className="orbit-node node-ivr" data-orbit="two" data-angle="4.1888" data-speed="-0.2">
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 10v4m4-7v10m4-13v16m4-13v10m4-7v4" /></svg><small>IVR</small>
      </div>
      <div className="art-caption"><span className="caption-dot" /> One connected ecosystem</div>
    </div>
  );
}
