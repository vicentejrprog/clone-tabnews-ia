"use client";

import dynamic from "next/dynamic";

// O confete usa o tamanho da janela, então só é renderizado no navegador.
const Confetti = dynamic(() => import("react-confetti"), { ssr: false });

export default function Confete() {
  return <Confetti recycle={false} numberOfPieces={400} />;
}
