import { useState } from "react";
import Sidebar from "@/components/layout/sidebar";
import ChatWidget from "@/components/chat/chat-widget";
import MobileHeader from "@/components/layout/mobile-header";
import DashboardView from "@/components/sections/dashboard-view";
import AnnouncementsSection from "@/components/sections/announcements-section";
import DocumentsSection from "@/components/sections/documents-section";
import ChatSection from "@/components/sections/chat-section";
import CreateAnnouncementModal from "@/components/modals/create-announcement-modal";
import UploadDocumentModal from "@/components/modals/upload-document-modal";
import CreateEventModal from "@/components/modals/create-event-modal";
import SearchModal from "@/components/modals/search-modal";
import ProfileModal from "@/components/modals/profile-modal";
import { useAuth } from "@/hooks/use-auth";

export default function DashboardPage() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("dashboard");
  const [announcementModalOpen, setAnnouncementModalOpen] = useState(false);
  const [uploadModalOpen, setUploadModalOpen] = useState(false);
  const [eventModalOpen, setEventModalOpen] = useState(false);
  const [searchModalOpen, setSearchModalOpen] = useState(false);
  const [profileModalOpen, setProfileModalOpen] = useState(false);
  const { user } = useAuth();

  const today = new Date().toLocaleDateString("pt-BR", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  return (
    <div className="bg-slate-50 min-h-screen">
      {/* Mobile menu overlay */}
      {sidebarOpen && (
        <div 
          className="fixed inset-0 bg-black bg-opacity-50 z-40 lg:hidden"
          onClick={() => setSidebarOpen(false)}
          data-testid="mobile-overlay"
        />
      )}

      <Sidebar 
        isOpen={sidebarOpen} 
        onClose={() => setSidebarOpen(false)}
        activeSection={activeSection}
        onSectionChange={setActiveSection}
      />

      <div className="lg:ml-64 transition-all duration-300">
        <MobileHeader onMenuClick={() => setSidebarOpen(true)} />

        <main className="p-6">
          {/* Welcome Section */}
          <div className="mb-8">
            <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between mb-6">
              <div>
                <h1 className="text-2xl lg:text-3xl font-bold text-gray-900 mb-2">
                  Bem-vindo, <span data-testid="text-username">{user?.name || "Usuário"}!</span>
                </h1>
                <p className="text-gray-600" data-testid="text-date">
                  {today}
                </p>
              </div>
            </div>

            {/* Content based on active section */}
            {activeSection === "dashboard" && (
              <DashboardView
                onCreateAnnouncement={() => setAnnouncementModalOpen(true)}
                onUploadDocument={() => setUploadModalOpen(true)}
                onCreateEvent={() => setEventModalOpen(true)}
                onSearch={() => setSearchModalOpen(true)}
                onProfile={() => setProfileModalOpen(true)}
              />
            )}

            {activeSection === "announcements" && (
              <div className="space-y-6">
                <AnnouncementsSection onCreateClick={() => setAnnouncementModalOpen(true)} />
              </div>
            )}

            {activeSection === "documents" && (
              <div className="space-y-6">
                <DocumentsSection onUploadClick={() => setUploadModalOpen(true)} />
              </div>
            )}

            {activeSection === "chat" && (
              <ChatSection />
            )}

            {activeSection === "events" && (
              <div className="space-y-6">
                <div className="text-center py-12">
                  <h2 className="text-xl font-semibold text-gray-700 mb-2">Calendário de Eventos</h2>
                  <p className="text-gray-500">Funcionalidade em desenvolvimento...</p>
                </div>
              </div>
            )}

            {activeSection === "reports" && (
              <div className="space-y-6">
                <div className="text-center py-12">
                  <h2 className="text-xl font-semibold text-gray-700 mb-2">Relatórios e Analytics</h2>
                  <p className="text-gray-500">Funcionalidade em desenvolvimento...</p>
                </div>
              </div>
            )}

            {activeSection === "users" && (
              <div className="space-y-6">
                <div className="text-center py-12">
                  <h2 className="text-xl font-semibold text-gray-700 mb-2">Gerenciamento de Usuários</h2>
                  <p className="text-gray-500">Funcionalidade em desenvolvimento...</p>
                </div>
              </div>
            )}
          </div>
        </main>
      </div>

      {/* Modals */}
      <CreateAnnouncementModal 
        open={announcementModalOpen} 
        onOpenChange={setAnnouncementModalOpen} 
      />
      <UploadDocumentModal 
        open={uploadModalOpen} 
        onOpenChange={setUploadModalOpen} 
      />
      <CreateEventModal 
        open={eventModalOpen} 
        onOpenChange={setEventModalOpen} 
      />
      <SearchModal 
        open={searchModalOpen} 
        onOpenChange={setSearchModalOpen} 
      />
      <ProfileModal 
        open={profileModalOpen} 
        onOpenChange={setProfileModalOpen} 
      />

      {/* Chat Widget */}
      <ChatWidget />
    </div>
  );
}