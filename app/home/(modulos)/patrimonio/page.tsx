"use client";
import { CloudDownload, Filter, Plus, Search } from "lucide-react";
import { useMemo, useState } from "react";




import { usePatrimonioProvider } from "@/providers/patrimonio/PatrimonioProvider";
import {
  ASSET_CATEGORIES,
  getAssetCategoryLabel,
  getAssetStatusLabel,
} from "@/src/lib/patrimonio";
import { TabelaBens } from "./_components/TabelaBens";
import BtnExportPDF from "./_components/BtnExportPDF";
import { NewAssetModal } from "./_components/NewAssetModal";

export default function Home() {
  const [openModal, setOpenModal] = useState(false);

  const [showCategory, setShowCategory] = useState(false);
  const [showLocation, setShowLocation] = useState(false);

  const { bens, salas, refreshBens, refreshSalas, isLoadingBens, isLoadingSalas } = usePatrimonioProvider();

  const [selectedLocation, setSelectedLocation] = useState<string | null>(null);
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [searchTerm, setSearchTerm] = useState<string>("");

  const bensFiltrados = useMemo(() => {

    let lista = bens;

    if (selectedLocation && showLocation) {
      lista = lista.filter(
        (bem) =>
          bem.room.name.toLowerCase() === selectedLocation.toLowerCase()
      );
    }

    if (selectedCategory && showCategory) {
      lista = lista.filter((b) => b.category === selectedCategory);
    }

    const termo = searchTerm.trim().toLowerCase();
    if (termo) {
      lista = lista.filter((bem) => {
        const matchPatrimonio = bem.id?.toLowerCase().includes(termo);
        const matchDescricao = bem.description?.toLowerCase().includes(termo);
        const matchInterna = bem.tag?.toLowerCase().includes(termo);
        return matchPatrimonio || matchDescricao || matchInterna;
      });
    }
    return lista;
  }, [bens, selectedLocation, selectedCategory, searchTerm, showLocation, showCategory]);


  return (
    <>
      <div className="card card-border border-base-content/20 rounded-box flex flex-col gap-5 w-full max-w-5xl bg-base-100">
        <div className="card-body">
          <h1 className="card-title text-xl font-semibold text-neutral">Consulta de Bens</h1>
          <p className="text-soft">Pesquise todo o inventário registrado no sistema.</p>

          <div className="divider"></div>

          {/* Cabeçalho */}
          <div className="flex flex-col md:flex-row gap-2 item-center w-full">

            <label className="input flex-grow">
              <Search size={14} />
              <input
                type="search"
                className="grow"
                defaultValue={searchTerm || ""}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Pesquise por patrimônio, descrição ou identificação interna..." />
            </label>

            <select
              className={`select ${showCategory ? "" : "hidden"}`}
              value={selectedCategory || "Categoria"}
              onChange={(e) => setSelectedCategory(e.target.value === "Limpar" || e.target.value === "Categoria" ? null : e.target.value)}
            >
              <option value="Categoria" disabled={true}>Categoria</option>
              {ASSET_CATEGORIES.map((categoria) => (
                <option key={categoria.value} value={categoria.value}>
                  {categoria.label}
                </option>
              ))}
              <option value="Limpar" className="text-error">Limpar Filtros</option>
            </select>



            <input
              type="text"
              className={`input ${showLocation ? "" : "hidden"}`}
              placeholder={isLoadingSalas ? "Carregando Salas..." : "Localização"}
              disabled={isLoadingSalas}
              list="localizacoes"
              value={selectedLocation || ""}
              onChange={(e) => setSelectedLocation(e.target.value === "" ? null : e.target.value)}
            />
            <datalist id="localizacoes">
              {salas.map((sala) => (
                <option key={sala.id}>{sala.name}</option>
              ))}
            </datalist>



            <div className="flex flex-row gap-2 justify-between md:justify-start md:ml-auto ">

              <BtnExportPDF data={bensFiltrados} />



              <details className="dropdown dropdown-end">
                <summary className="btn btn-accent btn-soft ">
                  <Filter size={14} />
                  Filtros
                </summary>

                <ul className="menu dropdown-content bg-base-100 rounded-box z-1 p-2 shadow-md border border-base-300">
                  <li>
                    <label className="label cursor-pointer">
                      <input
                        type="checkbox"
                        className="checkbox checkbox-sm"
                        checked={showCategory}
                        onChange={(e) => setShowCategory(e.target.checked)}
                      />
                      Categoria
                    </label>
                  </li>

                  <li>
                    <label className="label cursor-pointer">
                      <input
                        type="checkbox"
                        className="checkbox checkbox-sm"
                        checked={showLocation}
                        onChange={(e) => setShowLocation(e.target.checked)}
                      />
                      Localização
                    </label>
                  </li>

                </ul>
              </details>
            </div>

            <button className="btn btn-primary" onClick={() => setOpenModal(true)}>
              <Plus size={14} />
              Adicionar
            </button>

          </div>

          {!isLoadingBens && (
            <span>Exibindo <span className="text-primary font-bold">{bensFiltrados.length}</span> bens</span>
          )}

          <div className="overflow-x-auto rounded-box border border-base-300 bg-base-100 my-4">
            {isLoadingBens ? (
              <div className="flex justify-center items-center py-10 bg-base-200">
                <span className="loading loading-spinner loading-lg"></span>
              </div>
            ) : <TabelaBens headers={['Patrimônio', 'Descrição', 'Identificação Interna', 'Localização', 'Categoria', 'Status']} data={[
              ...bensFiltrados.map((bem) => [
                bem.id,
                bem.description,
                bem.tag,
                bem.room.name,
                getAssetCategoryLabel(bem.category),
                getAssetStatusLabel(bem.status),
              ])
            ]} />
            }


          </div>
        </div>
      </div>

      <NewAssetModal
        isOpen={openModal}
        onClose={() => setOpenModal(false)}
      />
    </>
  );
}
