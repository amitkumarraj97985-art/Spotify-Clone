const AlbumItem = ({ image, name, desc }) => {
  return (
    <div className="min-w-[180px] p-3 rounded cursor-pointer hover:bg-[#ffffff26]">

      <img
        src={image}
        className="rounded"
        alt=""
      />

      <p className="font-bold mt-2">
        {name}
      </p>

      <p className="text-slate-400 text-sm">
        {desc}
      </p>

    </div>
  );
};

export default AlbumItem;