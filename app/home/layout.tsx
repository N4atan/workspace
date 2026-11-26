

import { CalendarDays, PanelLeftOpen, ScanBarcode, Timeline } from "lucide-react";
import "../globals.css";

import { ReactNode } from "react";


export default function HomeLayout({ children }: { children: ReactNode }) {


    return (
        <main className="p-4 md:p-8 lg:p-24 flex flex-col items-center justify-start gap-8 min-h-screen bg-base-100">
            { children }
        </main>
    )

}
