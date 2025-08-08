import StatsCards from "@/components/dashboard/stats-cards";
import QuickActions from "@/components/dashboard/quick-actions";
import TodayEvents from "@/components/dashboard/today-events";
import RecentDocuments from "@/components/dashboard/recent-documents";
import AnnouncementsSection from "./announcements-section";
import DocumentsSection from "./documents-section";

interface DashboardViewProps {
  onCreateAnnouncement: () => void;
  onUploadDocument: () => void;
  onCreateEvent: () => void;
  onSearch: () => void;
  onProfile: () => void;
}

export default function DashboardView({
  onCreateAnnouncement,
  onUploadDocument,
  onCreateEvent,
  onSearch,
  onProfile,
}: DashboardViewProps) {
  return (
    <>
      {/* Stats Cards */}
      <StatsCards />

      {/* Quick Actions */}
      <QuickActions 
        onCreateAnnouncement={onCreateAnnouncement}
        onUploadDocument={onUploadDocument}
        onCreateEvent={onCreateEvent}
        onSearch={onSearch}
        onProfile={onProfile}
      />

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Left Column */}
        <div className="space-y-6">
          <AnnouncementsSection onCreateClick={onCreateAnnouncement} />
          <TodayEvents />
        </div>

        {/* Right Column */}
        <div className="space-y-6">
          <DocumentsSection onUploadClick={onUploadDocument} />
          <RecentDocuments />
        </div>
      </div>
    </>
  );
}