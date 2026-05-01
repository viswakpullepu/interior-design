import { useState, useEffect } from "react";

export function useImagePreloader(frameCount: number, basePath: string, extension: string = "jpg") {
  const [images, setImages] = useState<HTMLImageElement[]>([]);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    let loadedCount = 0;
    const imgArray: HTMLImageElement[] = [];

    for (let i = 1; i <= frameCount; i++) {
      const img = new Image();
      // Format number to 4 digits (e.g. 0001)
      const formattedNumber = i.toString().padStart(4, "0");
      img.src = `${basePath}${formattedNumber}.${extension}`;
      
      img.onload = () => {
        loadedCount++;
        if (loadedCount === frameCount) {
          setLoaded(true);
        }
      };

      // If image fails to load, we still count it so we don't block forever
      img.onerror = () => {
        loadedCount++;
        if (loadedCount === frameCount) {
          setLoaded(true);
        }
      };

      imgArray.push(img);
    }

    setImages(imgArray);
  }, [frameCount, basePath, extension]);

  return { images, loaded };
}
