"use client";

import { ReactNode } from "react"


interface PropsCustom {
    isOpen: boolean;
    children: ReactNode;
    footer: ReactNode;
}


export function TwoConfirmModalShell({ isOpen, children, footer }: PropsCustom) {
    return (
        <div
            className={`
                modal modal-bottom sm:modal-middle
                ${isOpen ? 'modal-open' : ''}
        `}
            role="dialog"
            aria-modal={isOpen}
            aria-hidden={!isOpen}
        >


            <div className="modal-box max-w-md bg-base-100 p-6">


                {children}

                <div className="modal-action">
                    {footer}
                </div>
            </div>

        </div>
    )
}