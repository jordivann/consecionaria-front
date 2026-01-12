import { useEffect, useState } from "react";

export function useResponsiveLimit() {
  const getLimit = () => {
    const width = window.innerWidth;

    if (width < 768) return 4;      // mobile
    if (width < 1200) return 6;     // tablet
    return 8;                       // desktop
  };

  const [limit, setLimit] = useState(getLimit);

  useEffect(() => {
    const onResize = () => setLimit(getLimit());
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  return limit;
}


// Cuando tengas backend:

// /featured?limit=8

// o /featured?device=mobile

// o todo desde el backend

// 👉 No vas a reescribir nada, solo cambias el origen de datos.