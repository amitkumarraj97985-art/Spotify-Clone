import { assets, songsData } from "../assets/assets"

const LikedSongs = () => {

    return(

        <div className="text-white p-6">

            {/* Header */}

            <div className="flex items-center gap-5">

                <img
                    className="w-40 rounded"
                    src={assets.like_icon}
                    alt=""
                />

                <div>

                    <p className="text-sm">

                        Playlist

                    </p>

                    <h1 className="text-5xl font-bold mt-2">

                        Liked Songs

                    </h1>

                    <p className="text-gray-400 mt-3">

                        Your favorite songs collection

                    </p>

                </div>

            </div>


            {/* Song List */}

            <div className="mt-10">

                {

                    songsData.map((song)=>(
                        
                        <div
                        key={song.id}
                        className="grid grid-cols-3 gap-4 p-3 hover:bg-[#ffffff15] rounded cursor-pointer"
                        >

                            <div className="flex items-center gap-3">

                                <img
                                className="w-12 rounded"
                                src={song.image}
                                alt=""
                                />

                                <div>

                                    <p>

                                        {song.name}

                                    </p>

                                    <p className="text-sm text-gray-400">

                                        {song.artist}

                                    </p>

                                </div>

                            </div>

                            <p className="text-gray-400">

                                Music

                            </p>

                            <p className="text-gray-400">

                                3:20

                            </p>

                        </div>

                    ))

                }

            </div>

        </div>

    )

}

export default LikedSongs