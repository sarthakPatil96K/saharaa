import Header from '@/components/Header';
import LiveChatInterface from '@/components/peer-support/LiveChatInterface';

interface ChatPageProps {
  params: {
    chatId: string;
  };
}

export default function ChatPage({ params }: ChatPageProps) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <Header />
      <div className="max-w-4xl mx-auto px-4 py-8">
        <LiveChatInterface chatId={params.chatId} />
      </div>
    </div>
  );
}