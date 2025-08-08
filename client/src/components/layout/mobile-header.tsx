import { Menu } from "lucide-react";
import { Button } from "@/components/ui/button";

interface MobileHeaderProps {
  onMenuClick: () => void;
}

export default function MobileHeader({ onMenuClick }: MobileHeaderProps) {
  return (
    <header className="lg:hidden bg-white shadow-sm border-b border-gray-200 p-4">
      <div className="flex items-center justify-between">
        <Button
          variant="ghost"
          size="icon"
          onClick={onMenuClick}
          className="p-2 -ml-2 text-gray-600 hover:bg-gray-100"
          data-testid="button-mobile-menu"
        >
          <Menu className="h-6 w-6" />
        </Button>
        <h1 className="text-lg font-semibold text-gray-900">Dashboard</h1>
        <div className="w-8"></div>
      </div>
    </header>
  );
}
