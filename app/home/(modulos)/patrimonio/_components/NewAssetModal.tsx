"use client";


import { ApiResponse } from "@/actions/agendamento/reservations-actions";
import { BaseAsset, createAsset } from "@/actions/patrimonio/assets-actions";
import { ModalShell } from "@/components/ModalShell";
import { usePatrimonioProvider } from "@/providers/patrimonio/PatrimonioProvider";
import { ASSET_CATEGORIES, ASSET_STATUSES } from "@/src/lib/patrimonio";
import { stat } from "fs";
import { BuildingComplexPlus } from "lucide-react";
import { useRef, useState, type FormEvent } from "react";
import toast from "react-hot-toast";


interface NewAssetModalProps {
    isOpen: boolean;
    onClose: () => void;
}

export function NewAssetModal({
    isOpen,
    onClose,
}: NewAssetModalProps) {
    const [isSubmitting, setIsSubmitting] = useState(false);
    const formRef = useRef<HTMLFormElement>(null);

    const { salas, isLoadingSalas, refreshBens } = usePatrimonioProvider();

    const handleClose = () => {
        if (isSubmitting) return;
        formRef.current?.reset();
        onClose();
    };

    const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
        if (isSubmitting) {
            e.preventDefault();
            return;
        }

        setIsSubmitting(true);

        e.preventDefault()

        const form = formRef.current;

        toast.loading('Registrando Bem', { id: 'new-asset' });
        
        const formData = new FormData(form!);
        console.log(formData)

        const data: ApiResponse<BaseAsset | null> = await createAsset(formData);

        toast.dismiss('new-asset');

        if (!data.success) {
            toast.error(data.message);
            console.error(data.error || data.message);
            return false;
        }

        toast.success(data.message);
        form!.reset();
        await refreshBens();
        
        setIsSubmitting(false);

        if (data.success) {
            onClose();
        }
    };

    return (
        <ModalShell
            title="Registrando Bem Patrimônial"
            icon={<BuildingComplexPlus />}
            isOpen={isOpen}
            onClose={handleClose}
            isSubmitting={isSubmitting}
            footer={
                <>
                    <button className="btn btn-soft" type="reset" form='form-new-asset'>Limpar Campos</button>
                    <button className="btn btn-primary" type="submit" form='form-new-asset' disabled={isSubmitting}>Registrar</button>
                </>
            }
        >
            <>
                <h4 className="text-xl font-semibold">Informações Básicas</h4>

                <form ref={formRef} onSubmit={handleSubmit} id="form-new-asset" className="grid grid-cols-2 gap-4 mt-5">
                    <fieldset className="fieldset col-span-2">
                        <legend className="fieldset-legend">Descreva o bem <span className="text-error">*</span></legend>
                        <input type="text" className="input w-full" placeholder="Descreva o bem" name="id" />
                    </fieldset>

                    <fieldset className="fieldset">
                        <legend className="fieldset-legend">Número de Patrimônio <span className="text-error">*</span></legend>
                        <input type="text" className="input w-full" placeholder="Ex: 224242" name="description" />
                    </fieldset>

                    <fieldset className="fieldset">
                        <legend className="fieldset-legend">Identificação Interna</legend>
                        <input type="text" className="input w-full" placeholder="Este campo é opcional" name="tag" />
                    </fieldset>

                    <fieldset className="fieldset col-span-2">
                        <legend className="fieldset-legend">Onde o bem se encontra? <span className="text-error">*</span></legend>


                        <input
                            type="text"
                            className={`input w-full`}
                            placeholder={isLoadingSalas ? "Carregando Salas..." : "Localização"}
                            disabled={isLoadingSalas}
                            list="localizacoes"
                            name="roomName"
                        />
                        <datalist id="localizacoes">
                            {salas.map((sala) => (
                                <option key={sala.id}>{sala.name}</option>
                            ))}
                        </datalist>
                    </fieldset>

                    <fieldset className="fieldset">
                        <legend className="fieldset-legend">Categoria <span className="text-error">*</span></legend>
                        <select className="select w-full" defaultValue={''} name="category">
                            <option value={''} disabled={true}>Selecione</option>
                            {ASSET_CATEGORIES.map((status) => (
                                <option key={status.value} value={status.value}> {status.label}</option>
                            ))}
                        </select>
                    </fieldset>

                    <fieldset className="fieldset">
                        <legend className="fieldset-legend">Status <span className="text-error">*</span></legend>
                        <select className="select w-full" defaultValue={''} name="status">
                            <option value={''} disabled={true}>Selecione</option>
                            {ASSET_STATUSES.map((status) => (
                                <option key={status.value} value={status.value}> {status.label}</option>
                            ))}
                        </select>
                    </fieldset>
                </form>

            </>
        </ModalShell >
    );
}
