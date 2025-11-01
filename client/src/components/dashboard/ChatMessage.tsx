import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

interface ChatMessageProps {
  message: string;
  sender: "doctor" | "patient";
  senderName: string;
  senderAvatar?: string;
  timestamp: string;
}

export default function ChatMessage({ message, sender, senderName, senderAvatar, timestamp }: ChatMessageProps) {
  const isDoctor = sender === "doctor";
  const initials = senderName.split(" ").map(n => n[0]).join("");

  return (
    <div className={`flex gap-3 ${isDoctor ? 'flex-row-reverse' : 'flex-row'} mb-4`} data-testid={`chat-message-${sender}`}>
      <Avatar className="w-8 h-8">
        <AvatarImage src={senderAvatar} alt={senderName} />
        <AvatarFallback className="text-xs">{initials}</AvatarFallback>
      </Avatar>
      
      <div className={`flex flex-col ${isDoctor ? 'items-end' : 'items-start'} max-w-md`}>
        <div className={`px-4 py-3 ${
          isDoctor 
            ? 'bg-primary text-primary-foreground rounded-2xl rounded-tr-sm' 
            : 'bg-muted text-foreground rounded-2xl rounded-tl-sm'
        }`}>
          <p className="text-sm">{message}</p>
        </div>
        <span className="text-xs text-muted-foreground mt-1">{timestamp}</span>
      </div>
    </div>
  );
}
