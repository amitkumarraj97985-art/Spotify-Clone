import { useEffect, useRef, useState } from "react"
import { assets, songsData } from "../assets/assets"

const Player = () => {

    const [track, setTrack] = useState(songsData[0])
    const [playStatus, setPlayStatus] = useState(false)
    const [isLoop, setIsLoop] = useState(false)

    const audioRef = useRef(null)

    const seekBg = useRef(null)
    const seekBar = useRef(null)

    const volumeRef = useRef(null)

    const [time, setTime] = useState({

        currentTime: {
            minute: 0,
            second: 0
        },

        totalTime: {
            minute: 0,
            second: 0
        }

    })

    const playSong = () => {

        audioRef.current.play()
        setPlayStatus(true)

    }

    const pauseSong = () => {

        audioRef.current.pause()
        setPlayStatus(false)

    }

    const nextSong = () => {

        if (track.id < songsData.length - 1) {

            setTrack(songsData[track.id + 1])

        }
        else {

            setTrack(songsData[0])

        }

    }

    const prevSong = () => {

        if (track.id > 0) {

            setTrack(songsData[track.id - 1])

        }

    }

    const shuffleSong = () => {

        let randomIndex =

            Math.floor(
                Math.random() * songsData.length
            )

        setTrack(songsData[randomIndex])

    }

    const seekSong = (e) => {

        audioRef.current.currentTime =

            ((e.nativeEvent.offsetX /
                seekBg.current.offsetWidth)
                *
                audioRef.current.duration)

    }

    const changeVolume = (e) => {

        audioRef.current.volume =

            e.target.value

    }

    useEffect(() => {

        audioRef.current.ontimeupdate = () => {

            seekBar.current.style.width =

                Math.floor(
                    (audioRef.current.currentTime /
                        audioRef.current.duration) * 100
                ) + "%"

            setTime({

                currentTime: {

                    minute:
                        Math.floor(audioRef.current.currentTime / 60),

                    second:
                        Math.floor(audioRef.current.currentTime % 60)

                },

                totalTime: {

                    minute:
                        Math.floor(audioRef.current.duration / 60),

                    second:
                        Math.floor(audioRef.current.duration % 60)

                }

            })

        }

        audioRef.current.onended = () => {

            if (isLoop) {

                audioRef.current.play()

            }

            else {

                nextSong()

            }

        }

    }, [track, isLoop])

    return (

        <div className="h-[10%] bg-black text-white flex justify-between items-center px-4">

            <audio
                ref={audioRef}
                src={track.file}
            />

            {/* Left */}

            <div className="flex items-center gap-3">

                <img
                    className="w-12"
                    src={track.image}
                    alt=""
                />

                <div>

                    <p>{track.name}</p>

                    <p className="text-gray-400 text-sm">

                        {track.artist}

                    </p>

                </div>

            </div>


            {/* Center */}

            <div className="flex flex-col items-center gap-2">

                <div className="flex items-center gap-5">

                    <img
                        className="w-4 cursor-pointer"
                        src={assets.shuffle_icon}
                        onClick={shuffleSong}
                        alt=""
                    />

                    <img
                        className="w-4 cursor-pointer"
                        src={assets.prev_icon}
                        onClick={prevSong}
                        alt=""
                    />

                    {

                        playStatus ?

                            <img
                                className="w-8 cursor-pointer"
                                src={assets.pause_icon}
                                onClick={pauseSong}
                                alt=""
                            />

                            :

                            <img
                                className="w-8 cursor-pointer"
                                src={assets.play_icon}
                                onClick={playSong}
                                alt=""
                            />

                    }

                    <img
                        className="w-4 cursor-pointer"
                        src={assets.next_icon}
                        onClick={nextSong}
                        alt=""
                    />

                    <img
                        className="w-4 cursor-pointer"
                        src={assets.loop_icon}
                        onClick={() => setIsLoop(!isLoop)}
                        alt=""
                    />

                </div>


                <div className="flex items-center gap-3">

                    <p>

                        {time.currentTime.minute}:
                        {time.currentTime.second}

                    </p>

                    <div
                        ref={seekBg}
                        onClick={seekSong}
                        className="w-[30vw] h-1 bg-gray-500 rounded-full cursor-pointer"
                    >

                        <hr
                            ref={seekBar}
                            className="h-1 border-none bg-green-500 rounded-full w-0"
                        />

                    </div>

                    <p>

                        {time.totalTime.minute}:
                        {time.totalTime.second}

                    </p>

                </div>

            </div>


            {/* Right */}

            <div className="hidden lg:flex items-center gap-4">

                <img
                    className="w-5"
                    src={assets.playlist_icon}
                    alt=""
                />

                <img
                    className="w-5"
                    src={assets.volume_icon}
                    alt=""
                />

                <input
                    ref={volumeRef}
                    type="range"
                    min="0"
                    max="1"
                    step="0.1"
                    defaultValue="1"
                    onChange={changeVolume}
                />

            </div>

        </div>

    )

}

export default Player