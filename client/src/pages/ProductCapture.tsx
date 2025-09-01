import React, { useRef, useState } from "react";

export default function ProductForm() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [imgData, setImgData] = useState<string | null>(null);
  const [form, setForm] = useState({
    code: "",
    designation: "",
    casier: "",
    stock0: "",
    stock1: "",
    appro: "",
  });

  // Démarre la webcam
  React.useEffect(() => {
    navigator.mediaDevices.getUserMedia({ video: true }).then((stream) => {
      if (videoRef.current) videoRef.current.srcObject = stream;
    });
  }, []);

  // Capture l'image
  const handleCapture = () => {
    const video = videoRef.current;
    const canvas = canvasRef.current;
    if (video && canvas) {
      canvas.width = video.videoWidth;
      canvas.height = video.videoHeight;
      const ctx = canvas.getContext("2d");
      ctx?.drawImage(video, 0, 0, canvas.width, canvas.height);
      setImgData(canvas.toDataURL("image/png"));
    }
  };

  // Envoie au backend
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!imgData) return alert("Prenez une photo !");

    const res = await fetch(`${import.meta.env.VITE_API_URL}/api/add-product`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        ...form,
        image: imgData,
      }),
    });
    if (res.ok) {
      alert("Image stockée dans le document !");
      setImgData(null);
      setForm({
        code: "",
        designation: "",
        casier: "",
        stock0: "",
        stock1: "",
        appro: "",
      });
    }
  };

  return (
    <div>
      <h3>Ajouter un produit</h3>
      <form onSubmit={handleSubmit}>
        <input
          placeholder="Code"
          value={form.code}
          onChange={(e) => setForm({ ...form, code: e.target.value })}
          required
        />
        <input
          placeholder="Désignation"
          value={form.designation}
          onChange={(e) => setForm({ ...form, designation: e.target.value })}
          required
        />
        <input
          placeholder="Casier"
          value={form.casier}
          onChange={(e) => setForm({ ...form, casier: e.target.value })}
          required
        />
        <input
          placeholder="Stock 0"
          value={form.stock0}
          onChange={(e) => setForm({ ...form, stock0: e.target.value })}
          required
        />
        <input
          placeholder="Stock 1"
          value={form.stock1}
          onChange={(e) => setForm({ ...form, stock1: e.target.value })}
          required
        />
        <input
          placeholder="Appro"
          value={form.appro}
          onChange={(e) => setForm({ ...form, appro: e.target.value })}
          required
        />
        <button type="submit">Valider le produit</button>
      </form>
      <div style={{ marginTop: 20 }}>
        <video ref={videoRef} autoPlay width={320} height={240} />
        <button onClick={handleCapture}>Prendre la photo</button>
        <canvas ref={canvasRef} style={{ display: "none" }} />
        {imgData && <img src={imgData} alt="Aperçu" width={320} />}
      </div>
    </div>
  );
}
