import { memo, useState, useCallback } from "react";
import classnames from "classnames";

import { Input } from "./input";

import { TOGGLE_ITEM, REMOVE_ITEM, UPDATE_ITEM } from "../constants";

const formatDueDate = (dateString) => {
    if (!dateString) return "";
    const date = new Date(dateString);
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");
    const hours = String(date.getHours()).padStart(2, "0");
    const minutes = String(date.getMinutes()).padStart(2, "0");
    return `${year}/${month}/${day} ${hours}:${minutes}`;
};

const getRelativeTime = (dateString) => {
    if (!dateString) return "";
    const now = new Date();
    const dueDate = new Date(dateString);
    const diffMs = dueDate - now;
    const diffHours = Math.floor(Math.abs(diffMs) / (1000 * 60 * 60));
    const diffDays = Math.floor(Math.abs(diffMs) / (1000 * 60 * 60 * 24));

    if (diffMs < 0) {
        if (diffDays > 0) return `已逾期 ${diffDays} 天`;
        return `已逾期 ${diffHours} 小时`;
    } else {
        if (diffDays > 0) return `剩余 ${diffDays} 天`;
        return `剩余 ${diffHours} 小时`;
    }
};

const isOverdue = (dateString) => {
    if (!dateString) return false;
    return new Date(dateString) < new Date();
};

const isNearDue = (dateString) => {
    if (!dateString) return false;
    const now = new Date();
    const dueDate = new Date(dateString);
    const diffMs = dueDate - now;
    const diffHours = diffMs / (1000 * 60 * 60);
    return diffHours > 0 && diffHours <= 24;
};

export const Item = memo(function Item({ todo, dispatch, index }) {
    const [isWritable, setIsWritable] = useState(false);
    const [isEditingDueDate, setIsEditingDueDate] = useState(false);
    const { title, completed, id, dueDate } = todo;

    const toggleItem = useCallback(() => dispatch({ type: TOGGLE_ITEM, payload: { id } }), [dispatch, id]);
    const removeItem = useCallback(() => dispatch({ type: REMOVE_ITEM, payload: { id } }), [dispatch, id]);
    const updateItem = useCallback((id, title) => dispatch({ type: UPDATE_ITEM, payload: { id, title } }), [dispatch]);
    const updateDueDate = useCallback((id, dueDate) => dispatch({ type: UPDATE_ITEM, payload: { id, dueDate } }), [dispatch]);

    const handleDoubleClick = useCallback(() => {
        setIsWritable(true);
    }, []);

    const handleBlur = useCallback(() => {
        setIsWritable(false);
    }, []);

    const handleUpdate = useCallback(
        (title) => {
            if (title.length === 0)
                removeItem(id);
            else
                updateItem(id, title);

            setIsWritable(false);
        },
        [id, removeItem, updateItem]
    );

    const handleDueDateEdit = useCallback(() => {
        setIsEditingDueDate(true);
    }, []);

    const handleDueDateSave = useCallback((e) => {
        updateDueDate(id, e.target.value || null);
        setIsEditingDueDate(false);
    }, [id, updateDueDate]);

    const handleDueDateClear = useCallback(() => {
        updateDueDate(id, null);
        setIsEditingDueDate(false);
    }, [id, updateDueDate]);

    const handleDueDateCancel = useCallback(() => {
        setIsEditingDueDate(false);
    }, []);

    return (
        <li className={classnames({ completed: todo.completed })} data-testid="todo-item">
            <div className="view">
                {isWritable ? (
                    <Input onSubmit={handleUpdate} label="Edit Todo Input" defaultValue={title} onBlur={handleBlur} />
                ) : (
                    <>
                        <input className="toggle" type="checkbox" data-testid="todo-item-toggle" checked={completed} onChange={toggleItem} />
                        <label data-testid="todo-item-label" onDoubleClick={handleDoubleClick}>
                            {title}
                        </label>
                        {dueDate && !isEditingDueDate && (
                            <span className={classnames("due-date", { overdue: isOverdue(dueDate), "near-due": isNearDue(dueDate) })} data-testid="due-date-display">
                                <span className="due-date-info">
                                    <span className="due-date-text">{formatDueDate(dueDate)}</span>
                                    <span className="due-date-relative">{getRelativeTime(dueDate)}</span>
                                </span>
                            </span>
                        )}
                        {isEditingDueDate ? (
                            <div className="due-date-edit-container">
                                <input
                                    type="datetime-local"
                                    className="due-date-input"
                                    defaultValue={dueDate || ""}
                                    onChange={handleDueDateSave}
                                    data-testid="due-date-edit-input"
                                />
                                <button type="button" className="due-date-btn" onClick={handleDueDateClear}>清除</button>
                                <button type="button" className="due-date-btn" onClick={handleDueDateCancel}>取消</button>
                            </div>
                        ) : (
                            <button className="edit-due-date" data-testid="edit-due-date-button" onClick={handleDueDateEdit} title="编辑到期时间">
                                ⏰
                            </button>
                        )}
                        <button className="destroy" data-testid="todo-item-button" onClick={removeItem} />
                    </>
                )}
            </div>
        </li>
    );
});
