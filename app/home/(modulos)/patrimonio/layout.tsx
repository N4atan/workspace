"use client"

import { PatrimonioProvider } from "@/providers/patrimonio/PatrimonioProvider";
import "@daypicker/react/style.css";
import { usePathname } from "next/navigation";
import { Suspense } from "react";




export default function RootLayout({ children }: LayoutProps<"/">) {
  const pathName = usePathname();

  const isTabActive = (tab: string) => {
    return pathName.includes(tab);
  }

  return (
    <>
      <div role="tablist" className="tabs tabs-border border border-base-content/20 rounded-md w-full max-w-5xl">
        <a role="tab" className={`tab ${isTabActive('/') && 'tab-active'}`}>
          Busca
        </a>

        <a role="tab" className={`tab ${isTabActive('/pendencias') && 'tab-active'}`}>
          Pendências
        </a>

        <a role="tab" className={`tab ${isTabActive('/leitor') && 'tab-active'}`}>
          Leitor
        </a>
        
        <a role="tab" className={`tab ${isTabActive('/sincroniza') && 'tab-active'}`}>
          Sincronizar
        </a>
        
        <a role="tab" className={`tab ${isTabActive('/auditoria') && 'tab-active'}`}>
          Auditorias
        </a>
      </div>

      <Suspense fallback={<></>}>
        <PatrimonioProvider>
          {children}
        </PatrimonioProvider>
      </Suspense>
    </>
  );
}
