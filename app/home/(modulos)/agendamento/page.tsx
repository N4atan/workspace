"use client";

import { format } from "date-fns";
import { ptBR } from "date-fns/locale";
import { Calendar1Icon, ListMinusIcon, PlusIcon, CircleCheckBigIcon, Broom } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { DayPicker } from "@daypicker/react";
import { useReservationsContext } from "@/providers/agendamento/ReservationsProvider";






export default function Home() {
  const [today, setToday] = useState<Date | null>(null);
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);

  const { onHandleNewReservation, cache, labelError } = useReservationsContext();

  const modalRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    setToday(new Date());
    setSelectedDate(new Date());
  }, [])

  if (!today || !selectedDate) {
    return <div className="w-[95dvw] h-[95dvh] mx-auto my-4 skeleton"></div>
  }



  return (
    <>
      <section className="max-w-5xl w-full flex flex-row flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold">
            Agenda
          </h1>

          <p className="text-md capitalize opacity-70">
            Hoje: {format(today, " cccc, dd 'de' MMMM 'de' yyyy", { locale: ptBR })}
          </p>
        </div>

        <button className="btn btn-primary w-full md:w-auto" onClick={() => modalRef.current?.showModal()}>
          <PlusIcon size={16} />
          Adicionar Reserva
        </button>
      </section>

      <section className="max-w-5xl w-full flex flex-row flex-wrap items-start gap-4">

        <details className="w-full md:w-1/3 collapse  collapse-plus bg-base-100 border-base-300 border">
          <summary className="collapse-title font-semibold flex flex-row items-center">
            <Calendar1Icon size={16} className="mr-2 text-primary" />
            Calendário
          </summary>
          <div className="collapse-content text-sm">
            <div className="divider mt-0"> </div>

            <DayPicker
              mode="single"
              required
              selected={selectedDate}
              onSelect={setSelectedDate}
              classNames={{
                today: "font-bold",
                selected: "bg-primary text-primary-content",
              }}
            />
          </div>
        </details>

        <details className="flex-1 collapse  collapse-plus bg-base-100 border-base-300 border">
          <summary className="collapse-title font-semibold flex flex-row items-center">
            <ListMinusIcon size={16} className="mr-2 text-primary" />
            Agenda do Dia
          </summary>
          <div className="collapse-content text-sm">
            <div className="divider mt-0 text-content/70 text-sm">{format(selectedDate, "ccc, dd 'de' MMMM 'de' yyyy", { locale: ptBR })}</div>

            <ul className="list grid grid-cols-1 md:grid-cols-2 gap-2">

              {cache.filter((r) => r.date == format(selectedDate, 'yyyy-MM-dd')).map((r) => (
                <li key={r.id} className="list-row border border-base-300 hover:bg-base-200 hover:border-primary transition-colors duration-200">

                  <div className='min-w-12 flex flex-col justify-center items-center p-2 bg-primary text-primary-content rounded-lg'>
                    <span className="text-sm font-semibold">{r.startAt}</span>
                    <span className="text-xs opacity-60">{r.endAt}</span>
                  </div>

                  <div className="flex flex-col justify-center gap-1">
                    <div className="font-semibold">{r.reason}</div>
                    <div className="text-xs opacity-60">{r.author} - {r.departament}</div>
                  </div>
                </li>
              ))}

            </ul>
          </div>
        </details>

      </section>


      <dialog ref={modalRef} className="modal modal-bottom md:modal-middle">
        <div className="modal-box">
          <form method="dialog">
            {/* if there is a button in form, it will close the modal */}
            <button className="btn btn-sm btn-circle btn-ghost absolute right-2 top-2">✕</button>
          </form>

          <h3 className="font-bold text-lg">Criando uma Reserva!</h3>
          <p className="py-4">Preencha os campos abaixo para criar uma nova reserva.</p>
          <div className="divider my-0"></div>

          <form className="flex flex-col gap-4" id="reservation-form" onSubmit={onHandleNewReservation}>
            <fieldset className="fieldset w-full">
              <legend className="fieldset-legend">Qual o motivo da reserva?</legend>
              <input type="text" className="input w-full" placeholder="Ex.: Alinhamentos da T.I" name="reason" />
              <p className="label">Caso não preenchido, o sistema irá mostrar como "Não Informado".</p>
            </fieldset>

            <div className="grid grid-cols-1 md:grid-cols-2 md:gap-4">

              <fieldset className="fieldset">
                <legend className="fieldset-legend">Quem é o responsável? <span className="text-error">*</span></legend>
                <input type="text" className="input w-full" placeholder="" name="author" required />
              </fieldset>

              <fieldset className="fieldset">
                <legend className="fieldset-legend">Departamento <span className="text-error">*</span></legend>
                <input type="text" className="input w-full" placeholder="" required name="departament" />
              </fieldset>

            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 md:gap-4">

              <fieldset className="fieldset">
                <legend className="fieldset-legend">Data da Reserva <span className="text-error">*</span></legend>
                <input type="date" className="input w-full" placeholder="" name="date" required />
              </fieldset>

              <fieldset className="fieldset">
                <legend className="fieldset-legend">Início às <span className="text-error">*</span></legend>
                <input type="time" className="input w-full" placeholder="" name="startAt" required />
              </fieldset>

              <fieldset className="fieldset">
                <legend className="fieldset-legend">Término às <span className="text-error">*</span></legend>
                <input type="time" className="input w-full" placeholder="" name="endAt" required />
              </fieldset>

            </div>
            {labelError && (
              <p className="text-error">{labelError}</p>
            )}
          </form>

          <div className="modal-action">
            <button className="btn " type="reset" form="reservation-form">
              <Broom size={16} className="mr-2" />
              Limpar Campos
            </button>



            <button className="btn btn-success" form="reservation-form">
              <CircleCheckBigIcon size={16} className="mr-2" />
              Criar Reserva
            </button>
          </div>
        </div>

        <form method="dialog" className="modal-backdrop">
          <button>close</button>
        </form>

      
      </dialog>
    </ >
  );
}
