import { ReservationProvider } from "@/providers/agendamento/ReservationsProvider";
import { SuppliesProvider } from "@/providers/suprimentos/SuppliesProvider";
import "@daypicker/react/style.css";
import { Suspense } from "react";




export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <>
      <Suspense fallback={<></>}>
        <SuppliesProvider>
          {children}
        </SuppliesProvider>
      </Suspense>
    </>
  );
}
