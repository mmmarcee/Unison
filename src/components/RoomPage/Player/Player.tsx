/// <reference types="youtube" />
import { useEffect, useRef, useState, type FormEvent } from "react"
import { socket } from "../../../socket"
import type { VideoState } from "../../../../server/src/types"

type Props = {
  roomId: string
}

function getVideoId(link: string) {
  const match = link.match(/(?:youtu\.be\/|[?&]v=|\/shorts\/|\/embed\/|\/live\/)([\w-]{11})/)
  return match?.[1] ?? null
}


let apiPromise: Promise<void> | undefined

function loadYouTubeApi() {
  apiPromise ??= new Promise<void>((resolve) => {
    Object.assign(window, { onYouTubeIframeAPIReady: () => resolve() })
    const script = document.createElement("script")
    script.src = "https://www.youtube.com/iframe_api"
    document.head.append(script)
  })
  return apiPromise
}

export default function Player({ roomId }: Props) {
  const boxRef = useRef<HTMLDivElement>(null)
  const playerRef = useRef<YT.Player | null>(null)

  const roomRef = useRef({ videoLink: "", playing: false, time: 0, at: 0 })
  const catchUpRef = useRef(false)
  const [link, setLink] = useState("")
  const [message, setMessage] = useState("")

  function expectedTime() {
    const { playing, time, at } = roomRef.current
    return time + (playing ? (Date.now() - at) / 1000 : 0)
  }


  function apply(state: VideoState) {
    const newVideo = state.videoLink !== roomRef.current.videoLink
    roomRef.current = { ...state, at: Date.now() }

    const player = playerRef.current
    const videoId = getVideoId(state.videoLink)
    setMessage(videoId ? "" : "Only YouTube links work for now")
    if (!player || !videoId) return

    const status = player.getPlayerState()
    const notStarted = status === YT.PlayerState.CUED || status === YT.PlayerState.UNSTARTED
    const options = { videoId, startSeconds: state.time }

    if (state.playing) {
      catchUpRef.current = status !== YT.PlayerState.PLAYING || newVideo
      if (newVideo) player.loadVideoById(options)
      else {
        if (Math.abs(player.getCurrentTime() - state.time) > 1) {
          catchUpRef.current = true
          player.seekTo(state.time, true)
        }
        player.playVideo()
      }
    } else if (newVideo || notStarted) {
      player.cueVideoById(options)
    } else {
      player.pauseVideo()
      player.seekTo(state.time, true)
    }
  }


  function send(videoLink: string, playing: boolean, time: number) {
    roomRef.current = { videoLink, playing, time, at: Date.now() }
    socket.emit("video:update", { roomId, videoLink, playing, time })
  }

  function handleStateChange({ data, target }: YT.OnStateChangeEvent) {
    const playing = data === YT.PlayerState.PLAYING
    if (!playing && data !== YT.PlayerState.PAUSED) return

    const drift = Math.abs(target.getCurrentTime() - expectedTime())


    if (playing && catchUpRef.current) {
      catchUpRef.current = false
      if (drift > 2) target.seekTo(expectedTime(), true)
      return
    }
    catchUpRef.current = false

   
    if (playing === roomRef.current.playing && drift < 2) return
    send(roomRef.current.videoLink, playing, target.getCurrentTime())
  }

  useEffect(() => {
    let cancelled = false
    let player: YT.Player | undefined
    const target = document.createElement("div")
    boxRef.current?.append(target)

    loadYouTubeApi().then(() => {
      if (cancelled) return
      player = new YT.Player(target, {
        width: "100%",
        height: "100%",
        events: {
          onReady: () => {
            playerRef.current = player ?? null
            socket.emit("video:get", roomId, (state) => {
              if (state && !cancelled) apply(state)
            })
          },
          onStateChange: handleStateChange,
        },
      })
    })
    socket.on("video:state", apply)

    return () => {
      cancelled = true
      socket.off("video:state", apply)
      playerRef.current = null
      roomRef.current = { videoLink: "", playing: false, time: 0, at: 0 }
      player?.destroy()
      boxRef.current?.replaceChildren()
    }
  }, [roomId])

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const videoId = getVideoId(link)
    if (!videoId) {
      setMessage("Paste a YouTube link")
      return
    }
    socket.emit("video:update", { roomId, videoLink: link, playing: false, time: 0 })

    socket.emit("video:get", roomId, (state) => {
      if (state) apply(state)
    })
    setLink("")
  }

  return (
    <>
      <section aria-label="player" className="room-player">
        <div ref={boxRef}></div>
      </section>
      <form className="next-video-container" onSubmit={handleSubmit}>
        <input type="url" placeholder="Enter next video link"
          value={link} onChange={(e) => setLink(e.target.value)} />
        <button type="submit">Load Video</button>
      </form>
      {message && <p>{message}</p>}
    </>
  )
}