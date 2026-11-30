import { createContext, useCallback, useContext, useEffect, useRef, useState } from "react";
import { X } from "lucide-react";
import ZoomPane from "@/components/story/ZoomPane";

const LightboxContext = createContext({ open: () => {} });
export const useLightbox = () => useContext(LightboxContext);

export default function LightboxProvider({ children }) {
  const [item, setItem] = useState(null);
  const trigger = useRef(null);
  const dialog = useRef(null);

  const open = useCallback((image, el) => {
    trigger.current = el;
    setItem(image);
  }, []);
  const close = useCallback(() => setItem(null), []);

  useEffect(() => {
    if (!item) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    dialog.current?.querySelector("[data-close]")?.focus();
    const onKey = (e) => {
      if (e.key === "Escape") {
        e.preventDefault();
        close();
      } else if (e.key === "Tab") {
        const f = dialog.current?.querySelectorAll("button");
        if (!f?.length) return;
        const first = f[0];
        const last = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prevOverflow;
      trigger.current?.focus?.();
    };
  }, [item, close]);

  return (
    <LightboxContext.Provider value={{ open }}>
      {children}
      {item && (
        <div
          ref={dialog}
          data-lightbox
          role="dialog"
          aria-modal="true"
          aria-label={`Enlarged image: ${item.alt}`}
          className="fixed inset-0 z-[100] flex flex-col bg-foreground/[0.98] text-primary-foreground"
        >
          <button
            type="button"
            data-close
            onClick={close}
            aria-label="Close enlarged image"
            className="absolute right-3 top-3 z-10 flex size-12 items-center justify-center rounded-full bg-primary-foreground text-foreground shadow-lg hover:bg-accent"
          >
            <X className="size-6" />
          </button>
          <ZoomPane src={item.url} alt={item.alt} onBackdrop={close} />
          {item.caption && (
            <p className="mx-auto max-h-[22vh] max-w-3xl overflow-y-auto px-5 pb-5 pt-2 text-center font-ui text-sm leading-snug">
              {item.caption}
            </p>
          )}
        </div>
      )}
    </LightboxContext.Provider>
  );
}