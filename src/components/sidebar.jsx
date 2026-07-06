import { assets } from "../assets/assets"

const Sidebar = () => {

  return (

    <div className="w-[25%] h-full text-white p-2 hidden lg:flex flex-col">

      <div className="bg-[#121212] rounded p-4">

        <div className="flex items-center gap-3">

          <img src={assets.home_icon} className="w-6" />

          <p>Home</p>

        </div>

        <div className="flex items-center gap-3 mt-4">

          <img src={assets.search_icon} className="w-6" />

          <p>Search</p>

        </div>

      </div>

    </div>

  )

}

export default Sidebar