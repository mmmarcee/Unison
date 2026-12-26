import { useEffect, useState, type FormEvent } from "react"
import { socket } from "../../../socket"
import type { ChatMessage } from "../../../../server/src/types"

type Props = {
  roomId: string
}

export default function Chat({ roomId }: Props) {
  const [messages, setMessages] = useState<ChatMessage[]>([])
  const [text, setText] = useState("")

  useEffect(() => {
    const onMessage = (message: ChatMessage) => {
      setMessages((prev) => [...prev, message])
    }

    socket.on("chat:message", onMessage)
    return () => {
      socket.off("chat:message", onMessage)
    }
  }, [])

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    if (!text.trim()) return
    socket.emit("chat:send", { roomId, text })
    setText("")
  }

  return (
    <aside aria-label="chat" className="chat-container">
      <div className="chat-header">
        <h3>Chat</h3>
      </div>
      <div className="chat-messages">
        {messages.map((message) => (
          <div key={message.id}>
            <strong>{message.username}</strong>
            <div>{message.text}</div>
          </div>
        ))}
      </div>
      <form className="chat-form" onSubmit={handleSubmit}>
        <input type="text" maxLength={500} placeholder="Type a message..."
          value={text} onChange={(e) => setText(e.target.value)} />
        <button type="submit">Send</button>
      </form>
    </aside>
  )
}