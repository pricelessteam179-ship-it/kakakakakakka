import Head from "next/head";
import Image from "next/image";
import { Geist, Geist_Mono } from "next/font/google";
import styles from "@/styles/Home.module.css";
import { useEffect, useRef } from "react";
import Script from "next/script";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});
const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export default function Home() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let mounted = true;

    const interval = setInterval(() => {
      const container = containerRef.current;
      if (!mounted || !container) return;

      if (typeof window !== "undefined" && (window as any).Jupiter) {
        try {
          (window as any).Jupiter.init({
            displayMode: "integrated",
            hideHeader: true,
            container: container,
            integratedTargetId: "jup-container",
            defaultInputMint: "EPjFWdd5AufqSSqeM2qN1xzybapC8G4wEGGkZwyTDt1v", // USDC
            defaultOutputMint: "AFk1RUr18RCFjhKHQN7ufxPBiQYWjXifAw4y4n44jups", // Priceless
            defaultAmount: 1, // Menge in USDC
          });
          clearInterval(interval);
        } catch (e) {
          console.error("Jupiter.init error:", e);
        }
      }
    }, 100);

    return () => {
      mounted = false;
      clearInterval(interval);
    };
  }, []);

  return (
    <>
      <Head>
        <title>USDC → Priceless Swap</title>
        <meta name="description" content="Swap USDC to Priceless via Jupiter" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </Head>

      <div
        style={{
          background: "#000",
          minHeight: "100vh",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          padding: 20,
        }}
      >
        <div
          id="jup-container"
          ref={containerRef}
          style={{
            width: 420,
            height: 640,
            maxWidth: "100%",
            maxHeight: "100%",
            borderRadius: 16,
            overflow: "hidden",
            boxShadow: "0 10px 30px rgba(0,0,0,0.6)",
          }}
        />
        <Script
          src="https://plugin.jup.ag/plugin-v1.js"
          strategy="afterInteractive"
          onLoad={() => console.log("Jupiter plugin loaded")}
        />
      </div>
    </>
  );
}


