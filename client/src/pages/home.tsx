import Header from "@/components/layout/Header";
import Sidebar from "@/components/layout/Sidebar";
import ChatInterface from "@/components/chat/ChatInterface";
import Footer from "@/components/layout/Footer";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen bg-neutral-lightest font-body text-neutral-darkest">
      <Header />
      
      <main className="flex-grow container mx-auto px-4 py-6 flex flex-col md:flex-row gap-6">
        <Sidebar />
        <ChatInterface />
      </main>
      
      <Footer />
    </div>
  );
}
