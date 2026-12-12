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
    <div className="hero-art" ref={artRef} aria-label="Connected business technology illustration" role="img">
      <div className="orbit orbit-one" data-rotation="-26" />
      <div className="orbit orbit-two" data-rotation="40" />
      <div className="art-glow" />
      <div className="hub-core"><Image src="/dialhub-logo.png" width={230} height={139} alt="" className="hub-logo" /></div>
      <div className="orbit-node node-phone" data-orbit="one" data-angle="-1.5708" data-speed="0.28"><span>↗</span><small>VOICE</small></div>
      <div className="orbit-node node-cloud" data-orbit="one" data-angle="0" data-speed="0.28"><span>☁</span><small>CLOUD</small></div>
      <div className="orbit-node node-network" data-orbit="two" data-angle="1.5708" data-speed="-0.2"><span>⌘</span><small>NETWORK</small></div>
      <div className="orbit-node node-chat" data-orbit="two" data-angle="3.1416" data-speed="-0.2"><span>•••</span><small>CRM</small></div>
      <div className="art-caption"><span className="caption-dot" /> One connected ecosystem</div>
    </div>
  );
}
