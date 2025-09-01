import { useEffect, useRef } from "react";
import { BrowserMultiFormatReader, IScannerControls } from "@zxing/browser";

type Props = { onScan: (code: string) => void };

export default function BarcodeScan({ onScan }: Props) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const controlsRef = useRef<IScannerControls | null>(null);

  useEffect(() => {
    const reader = new BrowserMultiFormatReader();
    let mounted = true;

    (async () => {
      try {
        // null => appareil vidéo par défaut
        const controls = await reader.decodeFromVideoDevice(
          null,
          videoRef.current!,
          (result, err) => {
            if (result) onScan(result.getText());
            // err arrive souvent pendant la recherche, on ignore
          }
        );
        if (!mounted) controls.stop();
        else controlsRef.current = controls;
      } catch (e) {
        console.error("ZXing init error:", e);
      }
    })();

    return () => {
      mounted = false;
      // API correcte pour @zxing/browser
      controlsRef.current?.stop();

      // Fallback: couper le flux vidéo si besoin
      const stream = videoRef.current?.srcObject as MediaStream | null;
      stream?.getTracks().forEach((t) => t.stop());
    };
  }, [onScan]);

  return (
    <div>
      <h3>Scanner un code-barres</h3>
      <video ref={videoRef} width={300} height={300} />
    </div>
  );
}
