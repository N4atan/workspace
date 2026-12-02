import type { Metadata } from "next";
import { Work_Sans } from "next/font/google";
import "./globals.css";
import { Toaster } from "react-hot-toast";



export const metadata: Metadata = {
  title: "Hub",
  description: "Sistema Criado Pela Equipe de TI",
};

const workSans = Work_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"], // opcional se usar fonte variável
  variable: "--font-work-sans", // opcional para CSS / Tailwind
});

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${workSans.className} h-full antialiased`}
    >
      
      <body className="min-h-full flex flex-col">
        {children}


        <Toaster
          position="bottom-center"
          reverseOrder={false}
          containerStyle={{ zIndex: 9999 }}
        />
      </body>
    </html>
  );
}
