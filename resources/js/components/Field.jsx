import { cloneElement, useId } from 'react';

// React escapes every value it renders, so user input in labels/errors can never become HTML.
export default function Field({ label, error, children }) {
    const id = useId();
    const errorId = `${id}-error`;

    return (
        <div className="space-y-1.5">
            <label htmlFor={id} className="block text-sm font-medium text-slate-700 dark:text-slate-300">{label}</label>
            {cloneElement(children, {
                id,
                className: 'input',
                'aria-invalid': error ? true : undefined,
                'aria-describedby': error ? errorId : undefined,
            })}
            {error && <p id={errorId} className="text-sm text-red-600 dark:text-red-400">{error}</p>}
        </div>
    );
}
