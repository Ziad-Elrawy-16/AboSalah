import { useState } from "react";
import { useSite } from "../../context/SiteContext";
export default function Brand({ compact = false }) {
  const { storeName, logo } = useSite().settings;
  const [badLogo, setBadLogo] = useState(null);
  const name = storeName || "";
  return (
    <>
      {logo && logo !== badLogo && (
        <img
          src={logo}
          alt={name || "Abo Salah للبدل"}
          className="me-2 inline-block h-9 w-auto align-middle"
          onError={() => setBadLogo(logo)}
        />
      )}
      {name ? (
        <span>{name}</span>
      ) : compact ? (
        <span>Abo Salah للبدل</span>
      ) : (
        <span>
          Abo Salah للبدل <span className="text-primary">|</span>{" "}
          <span className="font-sans text-base opacity-85">Mostafa Suits</span>
        </span>
      )}
    </>
  );
}
