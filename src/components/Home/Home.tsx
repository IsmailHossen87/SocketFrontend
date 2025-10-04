import { useState, useEffect } from "react";
import { io } from "socket.io-client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const socket = io("http://localhost:5000");

export default function Home() {
  const [message, setMessage] = useState("");
  const [chat, setChat] = useState<string[]>([]);

  useEffect(() => {
    socket.on("Receive_message", (data) => {
      setChat((prev) => [...prev, data]);
    });

    return () => {
      socket.off("Receive_message");
    };
  }, []);

  const sendMessage = () => {
    if (message.trim() !== "") {
      socket.emit("send_message", message);
      setMessage("");
    }
  };

  return (
    <div className="flex flex-col items-center justify-center py-10 min-h-[calc(100vh-385px)] bg-gradient-to-br from-gray-50 to-gray-100">
      <Card className="w-full max-w-lg shadow-lg border border-gray-200">
        <CardHeader>
          <CardTitle className="text-center text-xl font-semibold text-gray-800">
            💬 Live Chat Room
          </CardTitle>
        </CardHeader>

        <CardContent>
          {/* Chat Box */}
          <div className="h-80 overflow-y-auto bg-white border border-gray-200 rounded-lg p-4 mb-4">
            {chat.length === 0 ? (
              <p className="text-center text-gray-400">No messages yet...</p>
            ) : (
              chat.map((msg, idx) => (
                <div
                  key={idx}
                  className="bg-gray-100 p-2 my-1 rounded-md text-sm text-gray-700"
                >
                  {msg}
                </div>
              ))
            )}
          </div>

          {/* Input and Send Button */}
          <div className="flex items-center gap-2">
            <Input
              type="text"
              placeholder="Type your message..."
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              className="flex-grow"
              onKeyDown={(e) => e.key === "Enter" && sendMessage()}
            />
            <Button onClick={sendMessage} className="px-6">
              Send
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
