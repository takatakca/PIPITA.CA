import { createFileRoute, Outlet } from "@tanstack/react-router";
import { PitaHeader } from "@/components/layout/pita-header";
import { PitaFooter } from "@/components/layout/pita-footer";

export const Route = createFileRoute("/orders")({
  component: OrdersLayout,
});

function OrdersLayout() {
  return (
    <div className="min-h-dvh bg-background">
      <PitaHeader />
      <Outlet />
      <PitaFooter />
    </div>
  );
}
