"use client";

import { ReactNode, useEffect } from 'react';

type ModalProps = {
    open: boolean;
    onClose: () => void;
    title?: string;
    children: ReactNode;
};

export function Modal({ open, onClose, title, children }: ModalProps) {
    useEffect(() => {
        const onKey = (e: KeyboardEvent) => {
            if (e.key === 'Escape') onClose();
        };
        if (open) document.addEventListener('keydown', onKey);
        return () => document.removeEventListener('keydown', onKey);
    }, [open, onClose]);

    if (!open) return null;
    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center">
            <div className="absolute inset-0 bg-black/40" onClick={onClose} />
            <div className="relative bg-white w-full max-w-lg mx-4 rounded-xl border border-gray-200 shadow-xl">
                <div className="px-5 py-4 border-b border-gray-200 flex items-center justify-between">
                    <div className="font-semibold text-black">{title}</div>
                    <button onClick={onClose} className="text-gray-500 hover:text-black">✕</button>
                </div>
                <div className="p-5">{children}</div>
            </div>
        </div>
    );
}
