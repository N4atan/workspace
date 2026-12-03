

"use client";



import { authClient } from "@/src/lib/better-auth/auth-client";
import { Session } from "better-auth";
import { ArrowRight, Barcode, Boxes, Car, CarFront, Clock, Hammer, ScanBarcode, UserGroup } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";
import toast from "react-hot-toast";



export default function HomePage() {

    const { data: session } = authClient.useSession()

    return (
        <>
            <div>
                <h1 className="text-3xl font-bold">
                    Visão Geral
                </h1>

                <p className="text-md capitalize opacity-70">
                    Um painel rápido com as principais informações dos módulos do sistema.
                </p>
            </div>
        </>
    )
}