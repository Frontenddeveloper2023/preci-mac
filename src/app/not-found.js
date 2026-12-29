export default function NotFound() {
  return (
    <div className="min-h-screen w-full bg-black text-white flex items-center justify-center px-4">
      <div className="flex items-center">
        <h1 className="text-2xl font-medium pr-5 mr-5 border-r border-white/30 text-[#F28C28]">
          404
        </h1>
        <p className="text-sm font-normal text-white">
          This page could not be found.
        </p>
      </div>
    </div>
  );
}

