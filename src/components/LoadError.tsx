'use client';

import { useLanguage } from './LanguageContext';

/** Shown in place of a module's content when its data source could not be reached. */
export default function LoadError({ message, onRetry }: { message?: string; onRetry?: () => void }) {
    const { t } = useLanguage();
    return (
        <div role="alert" className="min-h-[400px] flex flex-col items-center justify-center gap-4 px-6 text-center bg-slate-800/50 rounded-3xl border border-slate-700">
            <p className="text-rose-300 max-w-md">{message ?? t('load_error')}</p>
            <button
                onClick={onRetry ?? (() => window.location.reload())}
                className="px-4 py-2 rounded-xl bg-slate-700 text-white text-sm font-semibold hover:bg-slate-600 transition-colors"
            >
                {t('reload')}
            </button>
        </div>
    );
}
