import type { Metadata } from "next";
import { } from "next/font/google";
import "./globals.css";
import { Toaster } from "react-hot-toast";



export const metadata: Metadata = {
  title: "Hub",
  description: "Sistema Criado Pela Equipe de TI",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={` h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        {children}

        
        <Toaster
          position="bottom-center"
          reverseOrder={false}
        />
      </body>
    </html>
  );
}
