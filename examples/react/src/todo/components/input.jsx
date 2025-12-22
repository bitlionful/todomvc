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

const formatDateForInput = (date) => {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");
    const hours = String(date.getHours()).padStart(2, "0");
    const minutes = String(date.getMinutes()).padStart(2, "0");
    return `${year}-${month}-${day}T${hours}:${minutes}`;
};

const getQuickDate = (type) => {
    const now = new Date();
    switch (type) {
        case "today":
            now.setHours(23, 59, 0, 0);
            return formatDateForInput(now);
        case "tomorrow":
            now.setDate(now.getDate() + 1);
            now.setHours(23, 59, 0, 0);
            return formatDateForInput(now);
        case "thisWeekend": {
            const dayOfWeek = now.getDay();
            const daysUntilSaturday = (6 - dayOfWeek + 7) % 7 || 7;
            now.setDate(now.getDate() + daysUntilSaturday);
            now.setHours(23, 59, 0, 0);
            return formatDateForInput(now);
        }
        default:
            return "";
    }
};

export function Input({ onSubmit, placeholder, label, defaultValue, onBlur, showDueDate = false, defaultDueDate = "" }) {
    const [dueDate, setDueDate] = useState(defaultDueDate);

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

                if (showDueDate) {
                    onSubmit(sanitize(value), dueDate || null);
                } else {
                    onSubmit(sanitize(value));
                }
                e.target.value = "";
                setDueDate("");
            }
        },
        [onSubmit, showDueDate, dueDate]
    );

    const handleDueDateChange = useCallback((e) => {
        setDueDate(e.target.value);
    }, []);

    const handleQuickDate = useCallback((type) => {
        setDueDate(getQuickDate(type));
    }, []);

    const handleClearDueDate = useCallback(() => {
        setDueDate("");
    }, []);

    return (
        <div className="input-container">
            <input className="new-todo" id="todo-input" type="text" data-testid="text-input" autoFocus placeholder={placeholder} defaultValue={defaultValue} onBlur={handleBlur} onKeyDown={handleKeyDown} />
            <label className="visually-hidden" htmlFor="todo-input">
                {label}
            </label>
            {showDueDate && (
                <div className="due-date-container">
                    <input
                        type="datetime-local"
                        className="due-date-input"
                        value={dueDate}
                        onChange={handleDueDateChange}
                        data-testid="due-date-input"
                    />
                    <div className="quick-date-buttons">
                        <button type="button" className="quick-date-btn" onClick={() => handleQuickDate("today")}>今天</button>
                        <button type="button" className="quick-date-btn" onClick={() => handleQuickDate("tomorrow")}>明天</button>
                        <button type="button" className="quick-date-btn" onClick={() => handleQuickDate("thisWeekend")}>本周末</button>
                        {dueDate && <button type="button" className="quick-date-btn clear-btn" onClick={handleClearDueDate}>清除</button>}
                    </div>
                </div>
            )}
        </div>
    );
}
