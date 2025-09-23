import React, { useRef, useState } from "react";
import { PopoverForm } from "../components/ui/popover-form";
import { BackHomeButton } from "../components/BackHomeButton";

export default function ProductAdd() {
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
  const [conflict, setConflict] = useState<null | {
    oldImage: string;
    newImage: string;
  }>(null);
  const [showPopup, setShowPopup] = useState(false);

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

    setShowPopup(true);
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
      setConflict(null);
    } else if (res.status === 409) {
      const data = await res.json();
      setConflict({ oldImage: data.oldImage, newImage: data.newImage });
    }
  };

  // Fonction pour écraser l'image existante
  const handleOverwrite = async () => {
    const res = await fetch(`${import.meta.env.VITE_API_URL}/api/add-product`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        ...form,
        image: imgData,
        overwrite: true,
      }),
    });
    if (res.ok) {
      alert("Image écrasée avec succès !");
      setImgData(null);
      setForm({
        code: "",
        designation: "",
        casier: "",
        stock0: "",
        stock1: "",
        appro: "",
      });
      setConflict(null);
    }
  };

  return (
    <div>
      <BackHomeButton />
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
        {/* <PopoverForm
          open={showPopup}
          setOpen={setShowPopup}
          openChild={
            conflict && (
              <div style={{ padding: 10 }}>
                <h4>Conflit d'image détecté</h4>
                <div style={{ display: "flex", gap: 20 }}>
                  <div>
                    <p>Image existante :</p>
                    <img src={conflict.oldImage} alt="Ancienne" width={160} />
                  </div>
                  <div>
                    <p>Nouvelle image :</p>
                    <img src={conflict.newImage} alt="Nouvelle" width={160} />
                  </div>
                </div>
                <button
                  type="button"
                  onClick={handleOverwrite}
                  style={{ marginTop: 10 }}
                >
                  Écraser l'image existante
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setConflict(null);
                    setShowPopup(false);
                  }}
                  style={{ marginLeft: 10 }}
                >
                  Annuler
                </button>
              </div>
            )
          }
          showSuccess={false}
          title="Conflit d'image"
          showCloseButton={true}
        /> */}
        <input
          placeholder="Appro"
          value={form.appro}
          onChange={(e) => setForm({ ...form, appro: e.target.value })}
          required
        />
        <button type="submit">Valider le produit</button>
      </form>
      <div style={{ marginTop: 20 }}>
        <video ref={videoRef} autoPlay width={320} height={240}>
          <track kind="captions" />
        </video>
        <button type="button" onClick={handleCapture}>
          Prendre la photo
        </button>
        <canvas ref={canvasRef} style={{ display: "none" }} />
        {imgData && <img src={imgData} alt="Aperçu" width={320} />}
      </div>
      {conflict && (
        <div style={{ marginTop: 30, border: "1px solid #ccc", padding: 10 }}>
          <h4>Conflit d'image détecté</h4>
          <div style={{ display: "flex", gap: 20 }}>
            <div>
              <p>Image existante :</p>
              <img src={conflict.oldImage} alt="Ancienne" width={160} />
            </div>
            <div>
              <p>Nouvelle image :</p>
              <img src={conflict.newImage} alt="Nouvelle" width={160} />
            </div>
          </div>
          <button
            type="button"
            onClick={handleOverwrite}
            style={{ marginTop: 10 }}
          >
            Écraser l'image existante
          </button>
          <button
            type="button"
            onClick={() => setConflict(null)}
            style={{ marginLeft: 10 }}
          >
            Annuler
          </button>
        </div>
      )}
    </div>
  );
}
