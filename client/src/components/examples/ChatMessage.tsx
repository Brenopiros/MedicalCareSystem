import ChatMessage from '../dashboard/ChatMessage'
import drAvatar from "@assets/generated_images/Female_doctor_avatar_01909a66.png";

export default function ChatMessageExample() {
  return (
    <div className="p-6 max-w-4xl mx-auto bg-background">
      <ChatMessage
        message="Hello! I wanted to ask about the prescription you gave me last week."
        sender="patient"
        senderName="John Smith"
        timestamp="10:30 AM"
      />
      <ChatMessage
        message="Hi John! Of course, I'd be happy to help. What would you like to know about it?"
        sender="doctor"
        senderName="Dr. Sarah Johnson"
        senderAvatar={drAvatar}
        timestamp="10:32 AM"
      />
      <ChatMessage
        message="I'm experiencing some mild side effects. Is that normal?"
        sender="patient"
        senderName="John Smith"
        timestamp="10:33 AM"
      />
      <ChatMessage
        message="Some mild side effects can be normal during the first few days. Can you describe what you're experiencing?"
        sender="doctor"
        senderName="Dr. Sarah Johnson"
        senderAvatar={drAvatar}
        timestamp="10:35 AM"
      />
    </div>
  )
}
