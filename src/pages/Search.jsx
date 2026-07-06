import { useState } from "react"
import { songsData } from "../assets/assets"
import SongItem from "../components/SongItem"

const Search = () => {

    const [search, setSearch] = useState("")

    const filteredSongs =

        songsData.filter((song) =>

            song.name.toLowerCase()
                .includes(search.toLowerCase())

        )

    return (

        <div className="p-6 text-white">

            <input

                className="w-full p-3 rounded bg-[#242424] outline-none"

                type="text"

                placeholder="Search songs..."

                value={search}

                onChange={(e) => setSearch(e.target.value)}

            />

            <div className="mt-5 flex flex-col gap-3">

                {

                    filteredSongs.map((song) => (

                        <SongItem
                            key={song.id}
                            song={song}
                        />

                    ))

                }

            </div>

        </div>

    )

}

export default Search