import { Boxes, Filter, Plus, RefreshCcw, RotateCcw, Search, X } from "lucide-react";
import { SUPPLY_CATEGORIES, SUPPLY_SCHOOLS } from "./constants";

interface SuppliesToolbarProps {
    schoolSelected: string;
    onSchoolChange: (school: string) => void;
    searchTerm: string;
    onSearchChange: (value: string) => void;
    filters: string[];
    onToggleFilter: (category: string, isChecked: boolean) => void;
    onClearFilters: () => void;
    onOpenNewItem: () => void;
}

export function SuppliesToolbar({
    schoolSelected,
    onSchoolChange,
    searchTerm,
    onSearchChange,
    filters,
    onToggleFilter,
    onClearFilters,
    onOpenNewItem,
}: SuppliesToolbarProps) {
    return (
        <section className="max-w-6xl w-full mx-auto px-4 pt-6">
            <div className="bg-base-100 p-4 rounded-xl shadow-sm border border-base-300 no-print flex flex-col gap-4">
                <div>
                    <span className="text-xs font-bold uppercase text-base-content/60 flex items-center gap-1">
                        <Boxes size={14} className="text-[#003366]" /> Painel de Estoque Atual
                    </span>
                </div>

                <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-3 w-full">
                    <div className="flex flex-col sm:flex-row items-center gap-2 w-full lg:w-3/4">
                        <select
                            value={schoolSelected}
                            onChange={(e) => onSchoolChange(e.target.value)}
                            className="select select-sm select-bordered w-full sm:w-44 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-[#003366] bg-base-100"
                        >
                            {SUPPLY_SCHOOLS.map((school) => (
                                <option key={school.value} value={school.value}>
                                    {school.label}
                                </option>
                            ))}
                        </select>

                        <div className="flex items-center gap-1.5 w-full flex-1">
                            <label className="input input-sm input-bordered flex items-center gap-2 bg-gray-50 w-full">
                                <Search size={12} className="text-gray-400" />
                                <input
                                    type="text"
                                    value={searchTerm}
                                    onChange={(e) => onSearchChange(e.target.value)}
                                    placeholder="Pesquisar em todas categorias..."
                                    className="grow text-xs"
                                />
                            </label>
                            
                            <button
                                type="button"
                                onClick={() => onSearchChange("")}
                                className="btn btn-sm bg-gray-200 hover:bg-gray-300 text-gray-700 border-none"
                                title="Limpar pesquisa"
                            >
                                <RefreshCcw size={12} />
                            </button>
                        </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-2 w-full lg:w-auto justify-end">
                        <button
                            type="button"
                            onClick={onOpenNewItem}
                            className="btn btn-sm bg-[#F26522] hover:bg-[#d95318] text-white border-none shadow"
                        >
                            <Plus size={14} /> Novo Item
                        </button>
                        <button
                            type="button"
                            className="btn btn-sm bg-gray-600 hover:bg-gray-700 text-white border-none shadow"
                        >
                            <RotateCcw size={14} /> Desfazer
                        </button>
                    </div>
                </div>

                <div className="flex flex-wrap items-center gap-2 border-t border-base-300 pt-4">
                    <span className="text-xs font-semibold text-base-content/60 uppercase tracking-wider flex items-center gap-1 mr-1">
                        <Filter size={12} className="text-[#F26522]" /> Categoria:
                    </span>

                    <form className="filter gap-2">
                        {SUPPLY_CATEGORIES.map((cat) => (
                            <input
                                key={cat.value}
                                className="btn btn-sm bg-gray-100 text-gray-700 border-none checked:bg-[#003366] checked:text-white"
                                type="checkbox"
                                name="category"
                                aria-label={cat.label}
                                value={cat.value}
                                checked={filters.includes(cat.value)}
                                onChange={(e) => onToggleFilter(cat.value, e.target.checked)}
                            />
                        ))}

                        <button
                            type="button"
                            onClick={onClearFilters}
                            className="btn btn-sm btn-square"
                            title="Limpar filtros"
                        >
                            ×
                        </button>
                    </form>
                </div>
            </div>
        </section>
    );
}
