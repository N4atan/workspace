import { ReservationProvider } from "@/providers/agendamento/ReservationsProvider";
import "@daypicker/react/style.css";




export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <>
      <ReservationProvider>
        {children}
      </ReservationProvider>
    </>
  );
}
