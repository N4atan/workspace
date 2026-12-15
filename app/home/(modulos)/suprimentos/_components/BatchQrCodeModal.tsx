"use client";

import { useMemo, useRef, useState } from "react";
import { Printer, QrCode } from "lucide-react";
import { QRCodeSVG } from "qrcode.react";
import { ModalShell } from "@/components/ModalShell";
import { SuppliesType } from "@/actions/suprimentos/supplies-actions";

interface BatchQrCodeModalProps {
    supplies: SuppliesType[];
    disabled?: boolean;
}

type LayoutOption = {
    columns: 2 | 3 | 4;
    perPage: number;
    qrSize: number;
    label: string;
};

const LAYOUT_OPTIONS: LayoutOption[] = [
    { columns: 4, perPage: 24, qrSize: 78, label: "4 colunas (24 por página)" },
    { columns: 3, perPage: 15, qrSize: 96, label: "3 colunas (15 por página)" },
    { columns: 2, perPage: 8, qrSize: 120, label: "2 colunas (8 por página)" },
];

function escapeHtml(value: string): string {
    return value
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#39;");
}

function buildMoveUrl(currentHref: string, itemId: string): string {
    const url = new URL(currentHref);
    url.searchParams.set("movimentar", itemId);
    return url.toString();
}

function chunkArray<T>(items: T[], size: number): T[][] {
    const chunks: T[][] = [];
    for (let i = 0; i < items.length; i += size) {
        chunks.push(items.slice(i, i + size));
    }
    return chunks;
}

export function BatchQrCodeModal({ supplies, disabled = false }: BatchQrCodeModalProps) {
    const [isOpen, setIsOpen] = useState(false);
    const [currentHref, setCurrentHref] = useState("");
    const [columns, setColumns] = useState<2 | 3 | 4>(4);
    const previewContainerRef = useRef<HTMLDivElement>(null);

    const activeLayout =
        LAYOUT_OPTIONS.find((opt) => opt.columns === columns) ?? LAYOUT_OPTIONS[0];

    const pages = useMemo(
        () => chunkArray(supplies, activeLayout.perPage),
        [supplies, activeLayout.perPage]
    );

    const handleOpen = () => {
        setCurrentHref(window.location.href);
        setIsOpen(true);
    };

    const handlePrint = () => {
        if (!previewContainerRef.current || supplies.length === 0) return;

        const svgElements = previewContainerRef.current.querySelectorAll("svg");
        if (svgElements.length === 0) return;

        const serializedLabels = supplies.map((item, index) => {
            const svgEl = svgElements[index];
            const svgMarkup = svgEl ? new XMLSerializer().serializeToString(svgEl) : "";
            const labelText = `${item.name} - ${item.category}`;
            return `
                <div class="etiqueta">
                    <div class="titulo">${escapeHtml(labelText)}</div>
                    <div class="qrcode">${svgMarkup}</div>
                </div>
            `;
        });

        const htmlPages = chunkArray(serializedLabels, activeLayout.perPage)
            .map((pageLabels) => `<div class="pagina">${pageLabels.join("")}</div>`)
            .join("");

        const iframe = document.createElement("iframe");
        iframe.style.position = "fixed";
        iframe.style.right = "0";
        iframe.style.bottom = "0";
        iframe.style.width = "0";
        iframe.style.height = "0";
        iframe.style.border = "0";
        document.body.appendChild(iframe);

        const doc = iframe.contentWindow?.document;
        if (!doc) {
            document.body.removeChild(iframe);
            return;
        }

        doc.open();
        doc.write(`<!DOCTYPE html>
<html lang="pt-BR">
<head>
    <meta charset="utf-8" />
    <title>Etiquetas QR Code (${supplies.length})</title>
    <style>
        * { box-sizing: border-box; margin: 0; padding: 0; }
        body {
            font-family: Arial, Helvetica, sans-serif;
            background: #fff;
            color: #000;
        }
        .pagina {
            display: grid;
            grid-template-columns: repeat(${activeLayout.columns}, minmax(0, 1fr));
            gap: 8px;
            align-content: start;
            break-after: page;
            page-break-after: always;
        }
        .pagina:last-child {
            break-after: auto;
            page-break-after: auto;
        }
        .etiqueta {
            display: flex;
            flex-direction: column;
            align-items: center;
            justify-content: space-between;
            gap: 6px;
            border: 1px solid #d4d4d4;
            padding: 8px;
            break-inside: avoid;
            page-break-inside: avoid;
        }
        .titulo {
            font-size: ${columns === 4 ? 10 : columns === 3 ? 11 : 12}px;
            font-weight: 700;
            text-align: center;
            width: 100%;
            border-bottom: 1px solid #d4d4d4;
            padding-bottom: 5px;
            line-height: 1.2;
            word-break: break-word;
        }
        .qrcode {
            display: flex;
            align-items: center;
            justify-content: center;
        }
        @media print {
            @page { size: A4 portrait; margin: 0.8cm; }
        }
    </style>
</head>
<body>
    ${htmlPages}
</body>
</html>`);
        doc.close();

        const cleanup = () => {
            if (iframe.parentNode) {
                iframe.parentNode.removeChild(iframe);
            }
        };

        iframe.contentWindow?.focus();
        iframe.contentWindow?.addEventListener("afterprint", cleanup, { once: true });
        iframe.contentWindow?.print();
        setTimeout(cleanup, 1000);
    };

    return (
        <>
            <button
                type="button"
                onClick={handleOpen}
                disabled={disabled}
                className="btn btn-xs btn-outline gap-1.5 whitespace-nowrap"
                title="Imprimir etiquetas QR Code dos itens filtrados"
            >
                <Printer size={13} />
                Imprimir Etiquetas
            </button>

            <ModalShell
                title="Imprimir Etiquetas em Lote"
                icon={<QrCode size={18} />}
                isOpen={isOpen}
                onClose={() => setIsOpen(false)}
                footer={
                    <div className="flex w-full gap-2">
                        <button
                            type="button"
                            onClick={() => setIsOpen(false)}
                            className="btn btn-ghost flex-1"
                        >
                            Cancelar
                        </button>
                        <button
                            type="button"
                            onClick={handlePrint}
                            disabled={!currentHref || supplies.length === 0}
                            className="btn btn-primary flex-1 gap-2"
                        >
                            <Printer size={16} />
                            Imprimir ({supplies.length})
                        </button>
                    </div>
                }
            >
                <div className="space-y-4">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 bg-base-200/50 border border-base-300 rounded-lg p-3">
                        <div className="text-xs text-base-content/70">
                            <span className="font-bold text-base-content">{supplies.length}</span>{" "}
                            {supplies.length === 1 ? "etiqueta" : "etiquetas"} em{" "}
                            <span className="font-bold text-base-content">{pages.length}</span>{" "}
                            {pages.length === 1 ? "página" : "páginas"} A4
                        </div>

                        <select
                            value={columns}
                            onChange={(e) => setColumns(Number(e.target.value) as 2 | 3 | 4)}
                            className="select select-xs select-bordered bg-base-100"
                            aria-label="Layout por página"
                        >
                            {LAYOUT_OPTIONS.map((opt) => (
                                <option key={opt.columns} value={opt.columns}>
                                    {opt.label}
                                </option>
                            ))}
                        </select>
                    </div>

                    <div
                        ref={previewContainerRef}
                        className="max-h-72 overflow-y-auto space-y-4 pr-1"
                    >
                        {pages.map((pageItems, pageIndex) => (
                            <div
                                key={`page-${pageIndex}`}
                                className="border border-base-300 rounded-lg p-3 bg-base-200/30 space-y-2"
                            >
                                <p className="text-[11px] font-semibold uppercase text-base-content/50">
                                    Página {pageIndex + 1}
                                </p>
                                <div
                                    className={`grid gap-2 ${
                                        columns === 4
                                            ? "grid-cols-4"
                                            : columns === 3
                                              ? "grid-cols-3"
                                              : "grid-cols-2"
                                    }`}
                                >
                                    {pageItems.map((item) => (
                                        <div
                                            key={item.id}
                                            className="border border-base-300 rounded-md p-2 bg-white text-black flex flex-col items-center gap-1.5"
                                        >
                                            <p className="text-[10px] font-bold text-center w-full border-b border-neutral-300 pb-1 line-clamp-2">
                                                {item.name} - {item.category}
                                            </p>
                                            {currentHref ? (
                                                <QRCodeSVG
                                                    value={buildMoveUrl(currentHref, item.id)}
                                                    size={activeLayout.qrSize}
                                                />
                                            ) : (
                                                <div className="skeleton w-20 h-20" />
                                            )}
                                        </div>
                                    ))}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </ModalShell>
        </>
    );
}
