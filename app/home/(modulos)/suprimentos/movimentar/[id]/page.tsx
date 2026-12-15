import { getSupplyById } from "@/actions/suprimentos/supplies-actions";
import { AlertCircle } from "lucide-react";
import { Suspense } from "react";
import { MovimentarItemForm } from "./_components/MovimentarItemForm";

interface MovimentarPageProps {
    params: Promise<{ id: string }>;
}

function MovimentarLoadingSkeleton() {
    return (
        <section className="w-full max-w-md mx-auto px-4 py-4">
            <div className="bg-base-100 border border-base-300 rounded-xl shadow-sm p-5 space-y-4">
                <div className="skeleton h-6 w-48" />
                <div className="skeleton h-16 w-full rounded-lg" />
                <div className="grid grid-cols-2 gap-3">
                    <div className="skeleton h-12 w-full rounded-lg" />
                    <div className="skeleton h-12 w-full rounded-lg" />
                </div>
                <div className="skeleton h-10 w-full rounded-lg" />
                <div className="skeleton h-10 w-full rounded-lg" />
            </div>
        </section>
    );
}

async function MovimentarItemLoader({ params }: MovimentarPageProps) {
    const { id } = await params;
    const response = await getSupplyById(id);

    if (!response.success || !response.data) {
        return (
            <section className="w-full max-w-md mx-auto px-4 py-8">
                <div className="bg-base-100 border border-base-300 rounded-xl shadow-sm p-6 text-center space-y-3">
                    <div className="w-12 h-12 rounded-full bg-error/10 text-error flex items-center justify-center mx-auto">
                        <AlertCircle size={24} />
                    </div>
                    <h1 className="text-lg font-bold text-base-content">
                        Item não disponível
                    </h1>
                    <p className="text-sm text-base-content/70">
                        {response.message || "Não foi possível localizar o item solicitado."}
                    </p>
                </div>
            </section>
        );
    }

    return (
        <section className="w-full max-w-md mx-auto px-4 py-4">
            <MovimentarItemForm initialItem={response.data} />
        </section>
    );
}

export default function MovimentarItemPage({ params }: MovimentarPageProps) {
    return (
        <Suspense fallback={<MovimentarLoadingSkeleton />}>
            <MovimentarItemLoader params={params} />
        </Suspense>
    );
}
