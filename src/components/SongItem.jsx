const SongItem = ({ song }) => {

    return(

        <div className="flex items-center gap-4 p-2 hover:bg-[#ffffff20] rounded cursor-pointer">

            <img
                className="w-12 h-12 rounded"
                src={song.image}
                alt=""
            />

            <div>

                <p className="font-semibold">

                    {song.name}

                </p>

                <p className="text-sm text-gray-400">

                    {song.artist}

                </p>

            </div>

        </div>

    )

}

export default SongItem