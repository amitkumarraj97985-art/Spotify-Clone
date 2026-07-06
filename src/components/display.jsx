import Navbar from "./Navbar";
import AlbumItem from "./AlbumItem";
import { albumsData } from "../assets/assets";

const Display = () => {
  return (
    <div className="w-[100%] m-2 px-6 pt-4 rounded bg-[#121212] text-white overflow-auto">

      <Navbar />

      <h1 className="my-5 font-bold text-2xl">
        Featured Charts
      </h1>

      <div className="flex overflow-auto gap-4">

        {albumsData.map((item) => (
          <AlbumItem
            key={item.id}
            image={item.image}
            name={item.name}
            desc={item.desc}
          />
        ))}

      </div>

      <h1 className="my-5 font-bold text-2xl">
        Today's Biggest Hits
      </h1>

      <div className="flex overflow-auto gap-4">

        {albumsData.map((item) => (
          <AlbumItem
            key={item.id}
            image={item.image}
            name={item.name}
            desc={item.desc}
          />
        ))}

      </div>

    </div>
  );
};

export default Display;