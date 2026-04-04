import Image from "next/image";

export default function PageBackground({ src }: { src: string }) {
  return (
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <Image
        src={src}
        alt=""
        fill
        className="object-cover scale-110 opacity-40"
        priority
        sizes="100vw"
      />
      {/* Gradient overlay — transparent at top to show the photo, fades to dark at bottom */}
      <div className="absolute inset-0 bg-gradient-to-b from-gray-950/40 via-gray-950/70 to-gray-950/95" />
    </div>
  );
}
