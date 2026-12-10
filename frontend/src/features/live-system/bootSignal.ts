import { useEffect, useState } from "react";

const EVENT = "boot:done";

/** La intro avisa al abrirse para que el hero anime justo entonces. */
export function signalBootDone() {
  document.documentElement.dataset.bootDone = "1";
  window.dispatchEvent(new Event(EVENT));
}

/** true cuando ya no hay intro delante (o nunca la hubo en esta visita). */
export function useBootReady(): boolean {
  const [ready, setReady] = useState(false);
  useEffect(() => {
    const root = document.documentElement;
    if (root.dataset.bootSeen || root.dataset.bootDone) {
      setReady(true);
      return;
    }
    const onDone = () => setReady(true);
    window.addEventListener(EVENT, onDone, { once: true });
    // Red de seguridad: igual que el CSS, nunca más de 3,4 s.
    const id = window.setTimeout(onDone, 3400);
    return () => {
      window.removeEventListener(EVENT, onDone);
      window.clearTimeout(id);
    };
  }, []);
  return ready;
}
