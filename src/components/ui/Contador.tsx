import { useState } from 'react'

export default function HeartCounter({ initial = 0, size = 22, className = '' }) {
    const [count, setCount] = useState(initial)

    return (
        <>
            <button
            type="button" onClick={() => setCount(c => c + 1)} aria-label="Me gusta" className={`group inline-flex items-center gap-2 rounded-xl border border-b-blue-700 bg-blue-300 px-3 py-2 text-sm text-black hover:bg-white/5 active:scale-95 ${className}`}>
            <svg
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth="1.8"
                fill="currentColor"
                style={{ width: size, height: size }}
                className="text-pink-500 transition group-active:scale-90">
                <path d="M12 21s-6.716-4.274-9.192-7.05C.642 11.64 1.07 8.37 3.293 6.44a5.31 5.31 0 0 1 7.414.43l.293.31.293-.31a5.31 5.31 0 0 1 7.414-.43c2.223 1.93 2.651 5.2.485 7.51C18.716 16.726 12 21 12 21z" />
            </svg>
            <span className="tabular-nums">{count}</span>
            </button>
        </>
    );
};
