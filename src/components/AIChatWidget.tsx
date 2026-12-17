import { X } from "lucide-react";
import { useState } from "react";
import ToggleWithText from "./ToggleWithText";
import PrimaryButton from "./Button/PrimaryButton";
import type { SVGProps } from "react";
import CategoryTab from "./CategoryTab";

const MicrophoneIcon = (props: SVGProps<SVGSVGElement>) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="currentColor"
    {...props}
  >
    <path d="M12 15a3 3 0 0 0 3-3V6a3 3 0 1 0-6 0v6a3 3 0 0 0 3 3Zm5-3a5 5 0 0 1-10 0H5a7 7 0 0 0 6 6.92V21h2v-2.08A7 7 0 0 0 19 12Z" />
  </svg>
);

type AIChatWidgetProps = {
  onClose: () => void;
};

type Message = {
  role: "user" | "assistant";
  text: string;
};

const AIChatWidget = ({ onClose }: AIChatWidgetProps) => {
  const [input, setInput] = useState("");
  const [tab, setTab] = useState("Chat");
  const [messages, setMessages] = useState<Message[]>([]);

  const handleSend = (text: string) => {
    if (!text.trim()) return;

    // 將用戶輸入 push 落 messages
    setMessages((prev) => [...prev, { role: "user", text }]);

    // 清空輸入框
    setInput("");

    // 模擬 AI 回覆（之後你可以換 API call）
    setTimeout(() => {
      setMessages((prev) => [
        ...prev,
        { role: "assistant", text: `Echo: ${text}` },
      ]);
    }, 500);
  };

  return (
    <div className="w-full min-h-[400px] xl:min-h-7/10 bg-[#1F2226] border border-gray-700 rounded-lg shadow-lg flex flex-col overflow-hidden text-white text-sm">
      {/* Header */}
      <div className="flex items-center justify-between p-4 border-b border-gray-600">
        <span className="flex items-center gap-1 text-left">🤖 AI Assistant Connected</span>
        <div className="flex gap-2">
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="w-11 h-11 flex items-center justify-center text-zinc-400 hover:text-white cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Body */}
      <div className="h-full flex flex-col p-4 gap-2 overflow-y-auto bg-[#181A1D]">
        {messages.length === 0 ? (
          // --- 初始顯示 Instruction ---
          <>
            <div className="font-bold">AI Trading Assistant</div>
            <div className="text-gray-400 text-xs">
              Enter trading commands to start intelligent conversation
            </div>
            <div className="text-gray-500 text-xs">
              Supports both voice and text input
            </div>
            <div className="text-gray-500 text-xs italic">
              For example: Buy $100 ETH, set 5% stop-loss...
            </div>
          </>
        ) : (
          // --- 有 message 之後顯示對話 ---
          <div className="flex flex-col gap-2">
            {messages.map((m, i) => (
              <div
                key={i}
                className={`px-3 py-2 rounded-lg max-w-[80%] ${
                  m.role === "user"
                    ? "bg-primary self-end text-on-primary"
                    : "bg-gray-700 self-start text-gray-200"
                }`}
              >
                {m.text}
              </div>
            ))}
          </div>
        )}
      </div>


      {/* Input */}
      <div className="flex items-center border-t border-gray-600 p-2 gap-2">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Send a message..."
          className="w-full px-2 py-3 rounded bg-[#0D1117] text-white text-xs outline-none border border-solid border-[#30363D]"
        />

        <PrimaryButton size="large" onClick={() => handleSend(input)}>
          Send
        </PrimaryButton>

        {/* Voice Button */}
        <button
          className="p-3 rounded-full bg-zinc-950 text-white hover:bg-primary hover:text-on-primary focus:bg-primary focus:text-on-primary transition"
          onClick={() => {
            const SpeechRecognition =
              (window as any).SpeechRecognition ||
              (window as any).webkitSpeechRecognition;

            if (!SpeechRecognition) {
              alert("Your browser does not support voice recognition.");
              return;
            }

            const recognition = new SpeechRecognition();
            recognition.lang = "en-US";
            recognition.interimResults = false;
            recognition.maxAlternatives = 1;

            recognition.start();

            recognition.onresult = (event: any) => {
              const transcript = event.results[0][0].transcript;
              handleSend(transcript);
            };

            recognition.onerror = (event: any) => {
              console.error("Speech recognition error:", event.error);
            };
          }}
        >
          <MicrophoneIcon className="h-5 w-5 text-white" />
        </button>
      </div>

      {/* Footer Tabs */}
      <div className="px-2 pb-2">
        <CategoryTab
          tabs={["Chat", "Analysis", "Strategy"]}
          activeTab={tab}
          onTabChange={setTab}
        />
        
      </div>
    </div>
  );
};

export default AIChatWidget;
