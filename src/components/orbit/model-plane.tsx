type Props = { label: string; src: string; onError: () => void };

export default function ModelPlane({ label, src, onError }: Props) {
  return <img src={src} alt={label} onError={onError} draggable={false} className="h-full w-full bg-stone object-cover" />;
}