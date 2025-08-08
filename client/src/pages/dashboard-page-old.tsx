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
                <p className="text-gray-600">
                  Hoje é <span data-testid="text-date">{today}</span>
                </p>
              </div>
              <div className="mt-4 lg:mt-0 flex flex-wrap gap-2">
                {(user?.role === "admin" || user?.role === "diretor") && (
                  <button 
                    onClick={() => setAnnouncementModalOpen(true)}
                    className="bg-primary text-white px-4 py-2 rounded-lg font-medium hover:bg-blue-700 transition-colors"
                    data-testid="button-new-announcement"
                  >
                    <i className="fas fa-plus mr-2"></i>
                    Novo Comunicado
                  </button>
                )}
                <button 
                  onClick={() => setUploadModalOpen(true)}
                  className="bg-white border border-gray-300 text-gray-700 px-4 py-2 rounded-lg font-medium hover:bg-gray-50 transition-colors"
                  data-testid="button-upload-document"
                >
                  <i className="fas fa-upload mr-2"></i>
                  Upload Documento
                </button>
              </div>
            </div>

            <StatsCards />
          </div>

          {/* Main Content Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2">
              <AnnouncementsSection />
            </div>

            <div className="space-y-8">
              <QuickActions 
                onUploadClick={() => setUploadModalOpen(true)}
                onSearchClick={() => setSearchModalOpen(true)}
                onEventClick={() => setEventModalOpen(true)}
                onProfileClick={() => setProfileModalOpen(true)}
              />
              <TodayEvents />
              <RecentDocuments />
            </div>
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
