import { useCallback, useState } from "react";

/** 16:9 ya da dikey telefon görüntüsü; adres boşsa veya yüklenemezse aynı boyutta yer tutucu. */
export function Screenshot({
  src,
  alt,
  placeholder,
  portrait = false,
}: {
  src: string;
  alt: string;
  placeholder: string;
  portrait?: boolean;
}) {
  const [failed, setFailed] = useState(false);
  // Sayfa hazır HTML ile geldiği için görsel, React devreye girmeden önce hata vermiş olabilir.
  const checkEarlyError = useCallback((img: HTMLImageElement | null) => {
    if (img?.complete && img.currentSrc && img.naturalWidth === 0) setFailed(true);
  }, []);
  const shape = `${portrait ? "aspect-[390/844]" : "aspect-video"} w-full bg-surface`;

  if (!src || failed) {
    return (
      <div className={`${shape} flex items-center justify-center p-4 text-center font-mono text-[0.8125rem] text-muted`}>
        {placeholder}
      </div>
    );
  }
  return (
    <img
      ref={checkEarlyError}
      src={src}
      alt={alt}
      width={portrait ? 390 : 1280}
      height={portrait ? 844 : 720}
      loading="lazy"
      decoding="async"
      onError={() => setFailed(true)}
      className={`${shape} object-cover object-top`}
    />
  );
}
