import {
  WorkspacePageHeader,
  WorkspaceSidebar,
} from "@/components/app/app-shell";
import { HomeDashboard } from "@/components/app/home-dashboard";
import { WallpaperPlate } from "@/components/landing/wallpaper";

const demoSources = [
  { type: "documents" },
  { type: "slack" },
  { type: "notion" },
  { type: "github" },
] as const;

export function HomeDemo() {
  return (
    <div className="relative isolate aspect-[4/3] w-[calc(100%+3rem)] overflow-visible sm:w-full sm:overflow-hidden sm:rounded-[20px] sm:shadow-[var(--bezel-shadow)] md:aspect-[16/10] lg:aspect-[5/2]">
      <WallpaperPlate className="landing-home-demo-backdrop rounded-l-[16px] sm:rounded-none">
        <div className="product-shell workspace-shell absolute bottom-0 left-[8%] h-[92%] w-[112%] overflow-hidden rounded-xl border border-border bg-surface text-foreground shadow-[var(--panel-shadow)] lg:bottom-auto lg:left-1/2 lg:top-1/2 lg:h-[90%] lg:w-[62%] lg:-translate-x-1/2 lg:-translate-y-1/2">
          <div className="landing-home-demo-canvas flex">
            <WorkspaceSidebar
              userName="Yash Gupta"
              pathname="/home"
              connectedTypes={demoSources.map((source) => source.type)}
              connectedCount={demoSources.length}
              demo
              forceDesktop
            />

            <div className="flex min-w-0 flex-1 flex-col bg-surface">
              <WorkspacePageHeader title="Dashboard" forceDesktop />
              <div className="relative min-h-0 flex-1 overflow-hidden bg-transparent p-4 sm:p-6">
                <HomeDashboard
                  userName="Yash Gupta"
                  connectedSources={demoSources}
                  forceDesktop
                />
              </div>
            </div>
          </div>
        </div>
      </WallpaperPlate>
    </div>
  );
}
