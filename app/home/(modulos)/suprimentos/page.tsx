"use client"
import { format } from 'date-fns';
import { SuppliesType } from "@/actions/suprimentos/supplies-actions";
import { useSuppliesContext } from "@/providers/suprimentos/SuppliesProvider";

import {
    ArrowDownUp,
    Box,
    Boxes,
    Calendar,
    CheckCircle2,
    ClipboardList,
    CloudUpload,
    Filter,
    History,
    Minus,
    Plus,
    RotateCcw,
    School,
    Search,
    Tags,
    Trash2,
    TriangleAlert,
    User,
    X,
} from "lucide-react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";

import { useEffect, useMemo, useState } from "react";



export default function EstoquePage() {

    const router = useRouter();
    const pathname = usePathname();
    const searchParams = useSearchParams();

    const [schoolSelected, setSchoolSelected] = useState<string>("Unisinos");
    const [filters, setFilters] = useState<string[]>([]);

    const [itemId, setItemId] = useState<string | null>(null);
    const [itemById, setItemById] = useState<SuppliesType | null>(null);

    const { onHandleNewSupplier, cache, onHandleMovimentar, cacheLog } = useSuppliesContext();

    const handleFilterChange = (cat: string, isChecked: boolean) => {
        if (isChecked) {
            setFilters((prev) => [...prev, cat]);
        } else {
            setFilters((prev) => prev.filter((item) => item != cat));
        }
    }

    const CATEGORIAS_FILTROS = [
        { label: "Escritório", value: "Material de Escritório" },
        { label: "TI", value: "Informática / TI" },
        { label: "Limpeza", value: "Limpeza" },
        { label: "Didático", value: "Didático / Apostilas" },
        { label: "Ensino Médio", value: "Ensino Médio" },
        { label: "RH", value: "RH" },
        { label: "Manutenção", value: "Manutenção" },
    ];

    const qtdLimit = 10;

    const filteredCache = useMemo(() => {
        let temp = cache;

        if (schoolSelected) {
            temp = temp.filter((item) => item.school == schoolSelected);
        }

        if (filters.length > 0) {
            temp = temp.filter((item) => filters.includes(item.category));
        }

        return temp;

    }, [filters, schoolSelected, cache])

    const onHandleMovimentarItem = (itemId: string) => {
        const params = new URLSearchParams(searchParams.toString());
        params.set('movimentar', itemId);

        setItemId(itemId); // Salva o ID
        setItemById(cache.find((item) => item.id === itemId) || null);

        router.push(`${pathname}?${params.toString()}`, { scroll: false });
    }

    const onHandleCloseMovimentarItem = () => {
        const params = new URLSearchParams(searchParams.toString());
        params.delete('movimentar');

        setItemId(null);
        setItemById(null);

        router.push(`${pathname}?${params.toString()}`, { scroll: false });
    }

    const isOpen = searchParams.get('movimentar') !== null;
    // Efeito para abrir e fechar o <dialog> nativo do HTML baseado na URL
    useEffect(() => {
        const modal = document.getElementById('modal_movimentar_item') as HTMLDialogElement;
        if (!modal) return;

        if (isOpen && !modal.open) {
            modal.showModal();
        } else if (!isOpen && modal.open) {
            modal.close();
        }
    }, [isOpen]);


    const getBadge = (mov_type: string) => {
        switch (mov_type) {
            case 'ENTRADA':
                return (
                    <span className="badge badge-soft badge-success text-xs font-semibold">
                        <Plus size={12} className="mr-1" /> ENTRADA
                    </span>
                )
            case 'SAIDA':
                return (
                    <span className="badge badge-soft badge-error text-xs font-semibold">
                        <Minus size={12} className="mr-1" /> SAÍDA
                    </span>
                )
            case 'CADASTRO':
                return (
                    <span className="badge badge-soft badge-neutral text-xs font-semibold">
                        <Box size={12} className="mr-1" /> CADASTRO
                    </span>
                )
            case 'DELETADO':
                return (
                    <span className="badge badge-soft badge-neutral text-xs font-semibold">
                        <Trash2 size={12} className="mr-1" /> DELETADO
                    </span>
                )
        }
    }


    return (
        <>
            {/* ================= HEADER (comentado) =================
            <header className="bg-[#003366] text-white shadow-md sticky top-0 z-50 no-print">
                ...
            </header>
            */}

            {/* ================= TOOLBAR ================= */}
            <section className="max-w-6xl w-full mx-auto px-4 pt-6">
                <div className="bg-base-100 p-4 rounded-xl shadow-sm border border-base-300 no-print flex flex-col gap-4">

                    {/* Linha 1: Título */}
                    <div>
                        <span className="text-xs font-bold uppercase text-base-content/60 flex items-center gap-1">
                            <Boxes size={14} className="text-[#003366]" /> Painel de Estoque Atual
                        </span>
                    </div>

                    {/* Linha 2: Search Bar + Select Escola + Botões de Ação */}
                    <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-3 w-full">

                        {/* Lado Esquerdo: Select Escola + Search Bar */}
                        <div className="flex flex-col sm:flex-row items-center gap-2 w-full lg:w-3/4">

                            {/* Select Escola */}
                            <select
                                value={schoolSelected}
                                onChange={(e) => setSchoolSelected(e.target.value)}
                                className="select select-sm select-bordered w-full sm:w-44 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-[#003366] bg-base-100"
                            >
                                <option value="Centro">Senac Centro</option>
                                <option value="Unisinos">Senac Unisinos</option>
                            </select>

                            {/* Search Bar */}
                            <div className="flex items-center gap-1.5 w-full flex-1">
                                <label className="input input-sm input-bordered flex items-center gap-2 bg-gray-50 w-full">
                                    <Search size={12} className="text-gray-400" />
                                    <input
                                        type="text"
                                        placeholder="Pesquisar em todas categorias..."
                                        className="grow text-xs"
                                    />
                                </label>
                                <button className="btn btn-sm bg-[#003366] hover:bg-[#004080] text-white border-none">
                                    <Search size={12} />
                                </button>
                                <button className="btn btn-sm bg-gray-200 hover:bg-gray-300 text-gray-700 border-none">
                                    <X size={12} />
                                </button>
                            </div>
                        </div>

                        {/* Lado Direito: Botões de Ação */}
                        <div className="flex flex-wrap items-center gap-2 w-full lg:w-auto justify-end">
                            <button
                                onClick={() => (document.getElementById('modal_novo_item') as HTMLDialogElement).showModal()}
                                className="btn btn-sm bg-[#F26522] hover:bg-[#d95318] text-white border-none shadow"
                            >
                                <Plus size={14} /> Novo Item
                            </button>
                            <button className="btn btn-sm bg-gray-600 hover:bg-gray-700 text-white border-none shadow">
                                <RotateCcw size={14} /> Desfazer
                            </button>
                        </div>
                    </div>

                    {/* Linha 3: Filtros daisyUI */}
                    <div className="flex flex-wrap items-center gap-2 border-t border-base-300 pt-4">
                        <span className="text-xs font-semibold text-base-content/60 uppercase tracking-wider flex items-center gap-1 mr-1">
                            <Filter size={12} className="text-[#F26522]" /> Categoria:
                        </span>

                        <form className="filter gap-2">
                            {CATEGORIAS_FILTROS.map((cat) => (
                                <input
                                    key={cat.value}
                                    className="btn btn-sm bg-gray-100 text-gray-700 border-none checked:bg-[#003366] checked:text-white"
                                    type="checkbox"
                                    name="category"
                                    aria-label={cat.label}
                                    value={cat.value}
                                    // Controla o estado do input baseado no array
                                    checked={filters.includes(cat.value)}
                                    // Dispara a sua função
                                    onChange={(e) => handleFilterChange(cat.value, e.target.checked)}
                                />
                            ))}

                            {/* Botão de limpar */}
                            <button
                                type="button"
                                onClick={() => setFilters([])}
                                className="btn btn-sm btn-square"
                                title="Limpar filtros"
                            >
                                ×
                            </button>
                        </form>
                    </div>

                </div>
            </section>

            {/* ================= INVENTORY ================= */}
            <section className="max-w-6xl w-full mx-auto px-4 py-6 space-y-6">
                {/* STATS */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                    <div className="stat bg-base-100 rounded-xl shadow-sm border border-base-300 border-l-4 border-l-[#003366]">
                        <div className="stat-title text-xs font-semibold text-base-content/60 uppercase tracking-wider">
                            Total de Itens
                        </div>
                        <div className="stat-value text-2xl text-base-content">{cache.length}</div>
                        <div className="stat-figure w-12 h-12 rounded-full bg-blue-50 text-[#003366] flex items-center justify-center">
                            <Boxes size={22} />
                        </div>
                    </div>

                    <div className="stat bg-base-100 rounded-xl shadow-sm border border-base-300 border-l-4 border-l-[#F26522]">
                        <div className="stat-title text-xs font-semibold text-base-content/60 uppercase tracking-wider">
                            Tipos de Suprimento
                        </div>
                        <div className="stat-value text-2xl text-base-content">{CATEGORIAS_FILTROS.length}</div>
                        <div className="stat-figure w-12 h-12 rounded-full bg-orange-50 text-[#F26522] flex items-center justify-center">
                            <Tags size={22} />
                        </div>
                    </div>

                    <div className="stat bg-base-100 rounded-xl shadow-sm border border-base-300 border-l-4 border-l-emerald-500">
                        <div className="stat-title text-xs font-semibold text-base-content/60 uppercase tracking-wider">
                            Qtd. Total Unidades
                        </div>
                        <div className="stat-value text-2xl text-base-content">{cache.reduce((acc, item) => acc + item.quantity, 0).toFixed()}</div>
                        <div className="stat-figure w-12 h-12 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center">
                            <Box size={22} />
                        </div>
                    </div>

                    <div className="stat bg-base-100 rounded-xl shadow-sm border border-base-300 border-l-4 border-l-amber-500">
                        <div className="stat-title text-xs font-semibold text-base-content/60 uppercase tracking-wider">
                            Alertas (Baixo Estoque)
                        </div>
                        <div className="stat-value text-2xl text-base-content">
                            {cache.reduce((acc, item) => item.quantity < qtdLimit ? acc + 1 : acc, 0)}
                        </div>
                        <div className="stat-figure w-12 h-12 rounded-full bg-amber-50 text-amber-600 flex items-center justify-center">
                            <TriangleAlert size={22} />
                        </div>
                    </div>
                </div>

                {/* TABLE */}
                <div className="bg-base-100 rounded-xl shadow-sm overflow-hidden border border-base-300 w-full">
                    <div className="px-6 py-4 border-b border-base-300 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2 sm:gap-0">
                        <h2 className="font-bold text-base-content text-base flex items-center gap-2">
                            <ClipboardList size={18} className="text-[#003366]" /> Suprimentos -{" "}
                            <span>Senac {schoolSelected}</span>
                        </h2>
                        <span className="badge badge-ghost badge-sm text-base-content/60">
                            Mostrando {filteredCache.length} registros
                        </span>
                    </div>
                    <div className="overflow-x-auto w-full">
                        {/* min-w-[900px] força a rolagem horizontal no mobile em vez de espremer */}
                        <table className="table table-zebra w-full min-w-[900px]">
                            <thead>
                                <tr className="text-base-content/60 uppercase text-xs tracking-wider">
                                    <th className="py-3 px-4 font-semibold whitespace-nowrap">Nome do Item</th>
                                    <th className="py-3 px-4 font-semibold whitespace-nowrap">Tipo de Suprimento</th>
                                    <th className="py-3 px-4 font-semibold text-center whitespace-nowrap">Quantidade</th>
                                    <th className="py-3 px-4 font-semibold text-center whitespace-nowrap">Un. Medida</th>
                                    <th className="py-3 px-4 font-semibold whitespace-nowrap">Última Atualização</th>
                                    <th className="py-3 px-4 font-semibold text-center whitespace-nowrap">Movimentar</th>
                                    <th className="py-3 px-4 font-semibold text-center whitespace-nowrap">Ações</th>
                                </tr>
                            </thead>
                            <tbody className="text-sm">
                                {filteredCache.map((item) => (
                                    <tr key={item.id} className="hover">
                                        <td className="py-3 px-4 font-medium text-base-content">
                                            {item.name}
                                        </td>
                                        <td className="py-3 px-4">
                                            <span className="badge bg-blue-50 text-[#003366] border border-blue-100 whitespace-nowrap">
                                                {item.category}
                                            </span>
                                        </td>
                                        <td className="py-3 px-4 text-center font-bold text-base-content">
                                            {item.quantity}
                                        </td>
                                        <td className="py-3 px-4 text-center text-xs font-semibold text-base-content/70">
                                            {item.measure}
                                        </td>
                                        <td className="py-3 px-4 text-base-content/60 text-xs whitespace-nowrap">
                                            dd/mm/aaaa
                                        </td>
                                        <td className="py-3 px-4 text-center">
                                            <button onClick={() => onHandleMovimentarItem(item.id)} className="btn btn-xs bg-[#003366] hover:bg-[#004080] text-white border-none whitespace-nowrap">
                                                <ArrowDownUp size={12} /> Movimentar
                                            </button>
                                        </td>
                                        <td className="py-3 px-4 text-center">
                                            <button className="btn btn-xs btn-ghost text-red-500 hover:bg-red-50">
                                                <Trash2 size={12} />
                                            </button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            </section>

            {/* ================= HISTORY ================= */}
            <section className="max-w-6xl w-full mx-auto px-4 py-6">
                <details className="bg-base-100 rounded-xl shadow-sm overflow-hidden border border-base-300 group" open>
                    <summary className="px-6 py-4 bg-base-200/50 flex justify-between items-center cursor-pointer list-none no-print hover:bg-base-200 transition">
                        <h2 className="font-bold text-base-content/80 text-sm flex items-center gap-2">
                            <History size={16} className="text-[#003366]" />
                            Histórico de Movimentações
                        </h2>
                        <div className="flex items-center gap-2">
                            <span className="badge badge-ghost badge-sm text-base-content/70 font-semibold">
                                3 registros
                            </span>
                            <span className="text-base-content/50 group-open:rotate-180 transition-transform">
                                ▾
                            </span>
                        </div>
                    </summary>

                    <div className="p-6 space-y-4 border-t border-base-300">
                        <div className="flex flex-wrap justify-between items-center gap-4 no-print">
                            <div className="flex flex-wrap items-center gap-3">
                                <div className="flex items-center gap-1.5">
                                    <label className="text-xs font-semibold uppercase text-base-content/60 flex items-center gap-1">
                                        <Calendar size={12} className="text-[#F26522]" /> Consulta
                                        Mensal:
                                    </label>
                                    <input
                                        type="month"
                                        className="input input-sm input-bordered text-xs font-medium bg-base-100"
                                    />
                                </div>
                                <button className="btn btn-sm btn-ghost border border-base-300 bg-base-200/50 text-base-content/60">
                                    Mostrar Tudo
                                </button>
                            </div>

                            <div className="flex items-center gap-2">
                                <button className="btn btn-sm bg-emerald-600 hover:bg-emerald-700 text-white border-none shadow">
                                    <CheckCircle2 size={14} /> Exportar Excel
                                </button>
                                <button className="btn btn-sm bg-rose-600 hover:bg-rose-700 text-white border-none shadow">
                                    <CheckCircle2 size={14} /> Exportar PDF
                                </button>
                                <button className="btn btn-sm bg-rose-50 hover:bg-rose-100 text-rose-600 border border-rose-200 ml-2">
                                    <Trash2 size={14} /> Limpar Histórico
                                </button>
                            </div>
                        </div>

                        <div
                            className="rounded-lg overflow-hidden border border-base-300"
                            id="history-print-area"
                        >
                            <div className="overflow-x-auto">
                                <table className="table table-sm w-full">
                                    <thead>
                                        <tr className="text-base-content/60 uppercase text-xs tracking-wider">
                                            <th className="py-2.5 px-4 font-semibold">Data / Hora</th>
                                            <th className="py-2.5 px-4 font-semibold">Unidade</th>
                                            <th className="py-2.5 px-4 font-semibold">Operação</th>
                                            <th className="py-2.5 px-4 font-semibold">Item</th>
                                            <th className="py-2.5 px-4 font-semibold text-center">
                                                Quantidade
                                            </th>
                                            <th className="py-2.5 px-4 font-semibold">Responsável</th>
                                            <th className="py-2.5 px-4 font-semibold text-center no-print">
                                                Ações
                                            </th>
                                        </tr>
                                    </thead>
                                    <tbody className="text-sm">
                                        {cacheLog.map((log) => (
                                            <tr key={log.id} className="hover">
                                                <td className="py-2.5 px-4 font-mono text-xs text-base-content/70">
                                                    {format(new Date(log.createdAt!), 'dd-MM-yyyy HH:mm')}
                                                </td>
                                                <td className="py-2.5 px-4 text-xs font-semibold text-[#003366]">
                                                    Senac {log.school}
                                                </td>
                                                <td className="py-2.5 px-4">
                                                    {getBadge(log.mov_type)}
                                                </td>
                                                <td className="py-2.5 px-4 font-medium text-base-content">
                                                    {log.supply.name || 'Item não encontrado'}
                                                </td>
                                                <td className="py-2.5 px-4 text-center font-bold text-base-content">
                                                    {log.quantity}
                                                </td>
                                                <td className="py-2.5 px-4 text-xs text-base-content/70 flex items-center gap-1">
                                                    <User size={12} className="text-[#F26522]" />
                                                    {log.user.name || 'Usuário não encontrado'}
                                                </td>
                                                <td className="py-2.5 px-4 text-center no-print">
                                                    <button className="btn btn-xs btn-ghost text-red-500 hover:bg-red-50">
                                                        <Trash2 size={12} />
                                                    </button>
                                                </td>
                                            </tr>
                                        ))}

                                    </tbody>
                                </table>
                            </div>
                        </div>
                    </div>
                </details>
            </section>


            {/* ================= MODAL: NOVO ITEM ================= */}
            {/* You can open the modal using document.getElementById('modal_novo_item').showModal() method */}
            <dialog id="modal_novo_item" className="modal modal-bottom sm:modal-middle no-print">
                <div className="modal-box max-w-md bg-base-100 p-6">

                    {/* Botão de Fechar (Padrão daisyUI) */}
                    <form method="dialog">
                        <button className="btn btn-sm btn-circle btn-ghost absolute right-2 top-2 text-base-content/50 hover:text-base-content">
                            <X size={18} />
                        </button>
                    </form>

                    {/* Título do Modal */}
                    <h3 className="font-bold text-base flex items-center gap-2 text-base-content mb-6">
                        <Box size={18} className="text-[#F26522]" />
                        Cadastro de Suprimento
                    </h3>

                    {/* Corpo do Modal */}
                    <form id="form-new-supplier" className="space-y-4" onSubmit={onHandleNewSupplier}>
                        <div>
                            <label htmlFor="name" className="block text-xs font-semibold uppercase text-base-content/60 mb-1">
                                Nome do Item
                            </label>
                            <input
                                id="name"
                                name="name"
                                type="text"
                                placeholder="Ex: Resma Papel A4 75g"
                                required
                                className="input input-sm input-bordered w-full text-sm focus:outline-none focus:ring-2 focus:ring-[#003366] bg-base-100"
                            />
                        </div>

                        <div>
                            <label htmlFor="category" className="block text-xs font-semibold uppercase text-base-content/60 mb-1">
                                Tipo de Suprimento
                            </label>
                            <select
                                id="category"
                                name="category"
                                required
                                defaultValue=""
                                className="select select-sm select-bordered w-full text-sm focus:outline-none focus:ring-2 focus:ring-[#003366] bg-base-100"
                            >
                                <option value="" disabled>Selecione a categoria...</option>
                                <option value="Material de Escritório">Material de Escritório</option>
                                <option value="Informática / TI">Informática / TI</option>
                                <option value="Limpeza">Limpeza</option>
                                <option value="Didático / Apostilas">Didático / Apostilas</option>
                                <option value="Ensino Médio">Ensino Médio</option>
                                <option value="RH">RH</option>
                                <option value="Manutenção">Manutenção</option>
                            </select>
                        </div>

                        <div>
                            <label htmlFor="school" className="block text-xs font-semibold uppercase text-base-content/60 mb-1">
                                Qual a escola?
                            </label>
                            <select
                                id="school"
                                name="school"
                                required
                                defaultValue=""
                                className="select select-sm select-bordered w-full text-sm focus:outline-none focus:ring-2 focus:ring-[#003366] bg-base-100"
                            >
                                <option value="" disabled>Selecione a escola...</option>
                                <option value="Centro">Centro</option>
                                <option value="Unisinos">Unisinos</option>
                            </select>
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                            <div>
                                <label htmlFor="quantity" className="block text-xs font-semibold uppercase text-base-content/60 mb-1">
                                    Quantidade
                                </label>
                                <input
                                    id="quantity"
                                    name="quantity"
                                    type="number"
                                    placeholder="0"
                                    min="0"
                                    required
                                    className="input input-sm input-bordered w-full text-sm focus:outline-none focus:ring-2 focus:ring-[#003366] bg-base-100"
                                />
                            </div>
                            <div>
                                <label htmlFor="measure" className="block text-xs font-semibold uppercase text-base-content/60 mb-1">
                                    Un. Medida
                                </label>
                                <select
                                    id="measure"
                                    name="measure"
                                    required
                                    defaultValue=""
                                    className="select select-sm select-bordered w-full text-sm focus:outline-none focus:ring-2 focus:ring-[#003366] bg-base-100"
                                >
                                    <option value="" disabled>Selecione...</option>
                                    <option value="UN">UN - Unidade</option>
                                    <option value="CX">CX - Caixa</option>
                                    <option value="PCT">PCT - Pacote</option>
                                    <option value="RES">RES - Resma</option>
                                    <option value="FRD">FRD - Fardo</option>
                                    <option value="L">L - Litro</option>
                                    <option value="ML">ML - Mililitro</option>
                                    <option value="KG">KG - Quilograma</option>
                                    <option value="G">G - Grama</option>
                                    <option value="M">M - Metro</option>
                                    <option value="M2">M² - Metro Quadrado</option>
                                    <option value="RL">RL - Rolo</option>
                                </select>
                            </div>
                        </div>
                    </form>

                    {/* Footer do Modal */}
                    <div className="modal-action border-t border-base-300 pt-4 mt-6">
                        <form method="dialog">
                            <button className="btn btn-sm bg-gray-100 hover:bg-gray-200 text-gray-700 border-none">
                                Cancelar
                            </button>
                        </form>
                        <button
                            form="form-new-supplier"
                            type="submit"
                            className="btn btn-sm bg-[#F26522] hover:bg-[#d95318] text-white border-none shadow"
                        >
                            Salvar Item
                        </button>
                    </div>
                </div>

                {/* Fundo escurecido clicável para fechar (daisyUI pattern) */}
                <form method="dialog" className="modal-backdrop">
                    <button>close</button>
                </form>
            </dialog>

            {/* ================= MODAL: MOVIMENTAR ITEM ================= */}
            <dialog id="modal_movimentar_item" className="modal modal-bottom sm:modal-middle no-print">
                <div className="modal-box max-w-md bg-base-100 p-6">

                    {/* Botão de Fechar (Agora chama a função de fechar a URL) */}
                    <button
                        onClick={onHandleCloseMovimentarItem}
                        className="btn btn-sm btn-circle btn-ghost absolute right-2 top-2 text-base-content/50 hover:text-base-content"
                    >
                        <X size={18} />
                    </button>

                    {/* Título do Modal */}
                    <h3 className="font-bold text-base flex items-center gap-2 text-base-content mb-6">
                        <ArrowDownUp size={18} className="text-[#F26522]" />
                        Movimentar Estoque
                    </h3>

                    {/* Card do Item Selecionado */}
                    <div className="bg-base-200/50 border border-base-300 rounded-lg p-3 mb-6">
                        <p className="text-xs font-semibold text-base-content/60 uppercase mb-1">Item Selecionado:</p>
                        <div className="flex justify-between items-center">
                            <p className="text-sm font-bold text-base-content">
                                {itemById?.name || "Carregando..."}
                            </p>
                            <span className="badge badge-ghost badge-sm font-bold">
                                Atual: {itemById?.quantity} {itemById?.measure}
                            </span>
                        </div>
                    </div>

                    {/* Corpo do Modal */}
                    <form
                        id="form-movement"
                        className="space-y-4"
                        onSubmit={onHandleMovimentar}
                    >
                        {/* Input hidden preenchido dinamicamente com o ID da URL */}
                        <input type="hidden" name="supplyId" value={itemId || ""} />
                        <input type="hidden" name="school" value={schoolSelected || ""} />

                        <div>
                            <label className="block text-xs font-semibold uppercase text-base-content/60 mb-2">
                                Tipo de Movimentação
                            </label>

                            <div className="grid grid-cols-2 gap-3 w-full">
                                <label className="cursor-pointer">
                                    <input
                                        type="radio"
                                        name="mov_type"
                                        value="ENTRADA"
                                        className="peer sr-only"
                                        defaultChecked
                                    />
                                    <div className="w-full flex items-center justify-center gap-2 py-3 rounded-lg border border-base-300 bg-base-100 text-base-content/60 font-semibold text-sm transition-all peer-checked:bg-emerald-500 peer-checked:text-white peer-checked:border-emerald-600 peer-checked:shadow-md">
                                        <Plus size={16} /> Entrada
                                    </div>
                                </label>

                                <label className="cursor-pointer">
                                    <input
                                        type="radio"
                                        name="mov_type"
                                        value="SAIDA"
                                        className="peer sr-only"
                                    />
                                    <div className="w-full flex items-center justify-center gap-2 py-3 rounded-lg border border-base-300 bg-base-100 text-base-content/60 font-semibold text-sm transition-all peer-checked:bg-rose-500 peer-checked:text-white peer-checked:border-rose-600 peer-checked:shadow-md">
                                        <Minus size={16} /> Saída
                                    </div>
                                </label>
                            </div>
                        </div>

                        <div>
                            <label className="block text-xs font-semibold uppercase text-base-content/60 mb-1">
                                Qtd. Movimentada
                            </label>
                            <input
                                type="number"
                                name="quantity"
                                placeholder="0"
                                min="1"
                                required
                                className="input input-sm input-bordered w-full text-sm focus:outline-none focus:ring-2 focus:ring-[#003366] bg-base-100"
                            />
                        </div>
                        <div>
                            <label className="block text-xs font-semibold uppercase text-base-content/60 mb-1">
                                Observação (Opcional)
                            </label>
                            <input
                                type="text"
                                name="observation"
                                placeholder="Ex: Retirada para evento..."
                                className="input input-sm input-bordered w-full text-sm focus:outline-none focus:ring-2 focus:ring-[#003366] bg-base-100"
                            />
                        </div>
                    </form>

                    {/* Footer do Modal */}
                    <div className="modal-action border-t border-base-300 pt-4 mt-6">
                        <button
                            type="button"
                            onClick={onHandleCloseMovimentarItem}
                            className="btn btn-sm bg-gray-100 hover:bg-gray-200 text-gray-700 border-none"
                        >
                            Cancelar
                        </button>
                        <button
                            type="submit"
                            form="form-movement"
                            className="btn btn-sm bg-[#003366] hover:bg-[#004080] text-white border-none shadow"
                        >
                            Confirmar Movimentação
                        </button>
                    </div>
                </div>

                {/* Fundo escurecido clicável para fechar */}
                <form method="dialog" className="modal-backdrop" onSubmit={onHandleCloseMovimentarItem}>
                    <button>close</button>
                </form>
            </dialog>
        </>
    );
}