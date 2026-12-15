"use client";

import { ReactNode, useRef, useState } from "react";
import { Download, Printer, QrCode } from "lucide-react";
import { ModalShell } from "@/components/ModalShell";
import { QRCodeSVG } from "qrcode.react";
import { SuppliesType } from "@/actions/suprimentos/supplies-actions";

interface QrCodeModalProps {
    item: SuppliesType;
    trigger?: ReactNode;
    triggerClassName?: string;
}

function escapeHtml(value: string): string {
    return value
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#39;");
}

export function QrCodeModal({
    item,
    trigger,
    triggerClassName = "btn btn-xs btn-ghost text-base-content/70 hover:bg-base-200",
}: QrCodeModalProps) {
    const [isOpen, setIsOpen] = useState(false);
    const [baseUrl, setBaseUrl] = useState("");
    const qrContainerRef = useRef<HTMLDivElement>(null);

    const handleOpen = () => {
        const url = new URL(window.location.href);
        url.searchParams.set("movimentar", item.id);
        setBaseUrl(url.toString());
        setIsOpen(true);
    };

    const labelText = `${item.name} - ${item.category}`;

    const handlePrint = () => {
        const svgElement = qrContainerRef.current?.querySelector("svg");
        if (!svgElement) return;

        const svgMarkup = new XMLSerializer().serializeToString(svgElement);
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
    <title>${escapeHtml(labelText)}</title>
    <style>
        * { box-sizing: border-box; margin: 0; padding: 0; }
        body {
            font-family: Arial, Helvetica, sans-serif;
            background: #fff;
            color: #000;
            padding: 16px;
        }
        .etiqueta {
            display: inline-flex;
            flex-direction: column;
            align-items: center;
            gap: 14px;
            border: 1.5px solid #d4d4d4;
            padding: 16px 24px;
            min-width: 240px;
            max-width: 100%;
        }
        .titulo {
            font-size: 14px;
            font-weight: 700;
            text-align: center;
            width: 100%;
            border-bottom: 1px solid #d4d4d4;
            padding-bottom: 10px;
            word-break: break-word;
        }
        .qrcode {
            display: flex;
            align-items: center;
            justify-content: center;
        }
        @media print {
            @page { margin: 1cm; }
        }
    </style>
</head>
<body>
    <div class="etiqueta">
        <div class="titulo">${escapeHtml(labelText)}</div>
        <div class="qrcode">${svgMarkup}</div>
    </div>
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

    const handleDownload = () => {
        const svgElement = qrContainerRef.current?.querySelector("svg");
        if (!svgElement) return;

        const svgData = new XMLSerializer().serializeToString(svgElement);
        const svgBlob = new Blob([svgData], { type: "image/svg+xml;charset=utf-8" });
        const url = URL.createObjectURL(svgBlob);
        const img = new Image();

        img.onload = () => {
            const padding = 24;
            const headerHeight = 44;
            const qrSize = 200;
            const width = Math.max(280, qrSize + padding * 2);
            const height = headerHeight + qrSize + padding * 2;

            const canvas = document.createElement("canvas");
            canvas.width = width;
            canvas.height = height;
            const ctx = canvas.getContext("2d");

            if (ctx) {
                ctx.fillStyle = "#ffffff";
                ctx.fillRect(0, 0, width, height);

                ctx.strokeStyle = "#d4d4d4";
                ctx.lineWidth = 2;
                ctx.strokeRect(1, 1, width - 2, height - 2);

                ctx.fillStyle = "#000000";
                ctx.font = "bold 14px Arial, sans-serif";
                ctx.textAlign = "center";
                ctx.textBaseline = "middle";
                ctx.fillText(labelText, width / 2, padding / 2 + 16, width - padding);

                ctx.drawImage(img, (width - qrSize) / 2, headerHeight + padding / 2, qrSize, qrSize);

                const pngUrl = canvas.toDataURL("image/png");
                const link = document.createElement("a");
                const safeName = item.name
                    .toLowerCase()
                    .replace(/[^a-z0-9]+/gi, "-")
                    .replace(/(^-|-$)/g, "");
                link.download = `qrcode-${safeName || item.id}.png`;
                link.href = pngUrl;
                link.click();
            }

            URL.revokeObjectURL(url);
        };

        img.src = url;
    };

    return (
        <>
            <button
                type="button"
                className={triggerClassName}
                onClick={handleOpen}
                aria-label={`Gerar QR Code de ${item.name}`}
                title="Gerar QR Code"
            >
                {trigger ?? <QrCode size={14} />}
            </button>

            <ModalShell
                title="Gerar QR Code"
                icon={<QrCode size={18} />}
                isOpen={isOpen}
                onClose={() => setIsOpen(false)}
                footer={
                    <div className="flex w-full gap-2">
                        <button
                            type="button"
                            onClick={handleDownload}
                            disabled={!baseUrl}
                            className="btn btn-outline flex-1 gap-2"
                        >
                            <Download size={16} />
                            Download
                        </button>
                        <button
                            type="button"
                            onClick={handlePrint}
                            disabled={!baseUrl}
                            className="btn btn-primary flex-1 gap-2"
                        >
                            <Printer size={16} />
                            Imprimir
                        </button>
                    </div>
                }
            >
                <div className="space-y-4">
                    <div className="bg-base-200/50 border border-base-300 rounded-lg p-3">
                        <p className="text-xs font-semibold text-base-content/60 uppercase mb-1">
                            Item Selecionado:
                        </p>
                        <div className="flex justify-between items-center gap-2">
                            <p className="text-sm font-bold text-base-content">{item.name}</p>
                            <span className="badge badge-ghost badge-sm font-bold whitespace-nowrap">
                                Atual: {item.quantity} {item.measure}
                            </span>
                        </div>
                    </div>

                    <div className="border border-base-300 rounded-lg p-4 bg-white text-black flex flex-col items-center gap-4">
                        <p className="text-sm font-bold text-center w-full border-b border-neutral-300 pb-2">
                            {labelText}
                        </p>
                        <div
                            ref={qrContainerRef}
                            className="flex items-center justify-center p-1"
                        >
                            {baseUrl ? (
                                <>
                                <QRCodeSVG value={baseUrl} size={176} />
                                <p className="label text-wrap">
                                    {baseUrl}
                                </p>
                                </>
                            ) : (
                                <div className="skeleton w-44 h-44" />
                            )}
                        </div>
                    </div>
                </div>
            </ModalShell>
        </>
    );
}
