// Basta aggiungere src/assets/foto.jpg (oppure .jpeg, .png, .webp).
const foto = Object.values(
  import.meta.glob<string>('../assets/foto.{jpg,jpeg,png,webp}', { eager: true, query: '?url', import: 'default' }),
)[0];
const forma = 'self-center size-44 sm:size-60 shrink-0 rounded-full border-4 border-marroncino entra-foto';

export function Foto() {
  if (foto) return <img src={foto} alt="Antonio Zotti" width={480} height={480} className={`${forma} object-cover`} />;
  return (
    <div className={`${forma} flex items-center justify-center bg-marroncino text-5xl font-semibold text-caffe sm:text-6xl`} aria-hidden="true">
      AZ
    </div>
  );
}
