import { useEffect } from "react";
import s from "./SitePreloader.module.css";

export default function SitePreloader({ onReady }) {
  useEffect(() => {
    const timer = window.setTimeout(() => onReady(true), window.matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : 850);
    return () => window.clearTimeout(timer);
  }, [onReady]);
  return <div className={s.loader} role="status" aria-label="Loading Capitvance"><div className={s.orbit}><span/><span/><span/><b>c</b></div><strong>capitvance</strong><p>MARKETS IN MOTION</p><div className={s.line}><i/></div></div>;
}
