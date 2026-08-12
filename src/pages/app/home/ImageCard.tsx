export function ImageCard({ image, type, text }: any) {
  return (
    <div className="group relative max-w-xs cursor-pointer overflow-hidden rounded-2xl pt-8 shadow-lg">
      <div className="flex h-12 items-center justify-center rounded-t-xl border-t-2 border-x-2">
        <span className="text-xl text-white">{type}</span>
      </div>
      <img
        src={image}
        alt=""
        className="transition-transform duration-200 group-hover:scale-105 border min-h-[500px] min-w-[320px]"
      />
      <div className="absolute inset-0 flex items-end bg-gradient-to-t from-black/60 to-transparent">
        <div className="flex flex-col p-4 text-lg text-white">
          <span>{text}</span>
        </div>
      </div>
    </div>
  );
}
