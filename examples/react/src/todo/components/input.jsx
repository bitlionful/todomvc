import { useCallback, useState } from "react";

const sanitize = (string) => {
    const map = {
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#x27;",
        "/": "&#x2F;",
    };
    const reg = /[&<>"'/]/gi;
    return string.replace(reg, (match) => map[match]);
};

const hasValidMin = (value, min) => {
    return value.length >= min;
};

export function Input({ onSubmit, placeholder, label, defaultValue, onBlur, showPomodoroInput = false }) {
    const [pomodoroCount, setPomodoroCount] = useState(1);

    const handleBlur = useCallback(() => {
        if (onBlur)
            onBlur();
    }, [onBlur]);

    const handleKeyDown = useCallback(
        (e) => {
            if (e.key === "Enter") {
                const value = e.target.value.trim();

                if (!hasValidMin(value, 2))
                    return;

                if (showPomodoroInput) {
                    onSubmit(sanitize(value), pomodoroCount);
                } else {
                    onSubmit(sanitize(value));
                }
                e.target.value = "";
                setPomodoroCount(1);
            }
        },
        [onSubmit, showPomodoroInput, pomodoroCount]
    );

    const handlePomodoroChange = useCallback((e) => {
        const value = parseInt(e.target.value, 10);
        if (!isNaN(value) && value >= 0) {
            setPomodoroCount(value);
        }
    }, []);

    return (
        <div className="input-container">
            <input className="new-todo" id="todo-input" type="text" data-testid="text-input" autoFocus placeholder={placeholder} defaultValue={defaultValue} onBlur={handleBlur} onKeyDown={handleKeyDown} />
            <label className="visually-hidden" htmlFor="todo-input">
                {label}
            </label>
            {showPomodoroInput && (
                <div className="pomodoro-input-container">
                    <label htmlFor="pomodoro-input" className="pomodoro-label">🍅</label>
                    <input
                        type="number"
                        id="pomodoro-input"
                        className="pomodoro-input"
                        min="0"
                        max="99"
                        value={pomodoroCount}
                        onChange={handlePomodoroChange}
                        data-testid="pomodoro-input"
                    />
                </div>
            )}
        </div>
    );
}
