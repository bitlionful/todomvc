import { memo, useState, useCallback } from "react";
import classnames from "classnames";

import { Input } from "./input";

import { TOGGLE_ITEM, REMOVE_ITEM, UPDATE_ITEM } from "../constants";

export const Item = memo(function Item({ todo, dispatch, index }) {
    const [isWritable, setIsWritable] = useState(false);
    const [isEditingPomodoro, setIsEditingPomodoro] = useState(false);
    const { title, completed, id, pomodoroCount = 0 } = todo;

    const toggleItem = useCallback(() => dispatch({ type: TOGGLE_ITEM, payload: { id } }), [dispatch, id]);
    const removeItem = useCallback(() => dispatch({ type: REMOVE_ITEM, payload: { id } }), [dispatch, id]);
    const updateItem = useCallback((id, title) => dispatch({ type: UPDATE_ITEM, payload: { id, title } }), [dispatch]);
    const updatePomodoro = useCallback((id, pomodoroCount) => dispatch({ type: UPDATE_ITEM, payload: { id, pomodoroCount } }), [dispatch]);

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

    const handlePomodoroClick = useCallback(() => {
        setIsEditingPomodoro(true);
    }, []);

    const handlePomodoroChange = useCallback((e) => {
        const value = parseInt(e.target.value, 10);
        if (!isNaN(value) && value >= 0) {
            updatePomodoro(id, value);
        }
    }, [id, updatePomodoro]);

    const handlePomodoroBlur = useCallback(() => {
        setIsEditingPomodoro(false);
    }, []);

    const handlePomodoroKeyDown = useCallback((e) => {
        if (e.key === "Enter" || e.key === "Escape") {
            setIsEditingPomodoro(false);
        }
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
                        <span className="pomodoro-display" onClick={handlePomodoroClick} data-testid="pomodoro-display">
                            {isEditingPomodoro ? (
                                <input
                                    type="number"
                                    className="pomodoro-edit-input"
                                    min="0"
                                    max="99"
                                    value={pomodoroCount}
                                    onChange={handlePomodoroChange}
                                    onBlur={handlePomodoroBlur}
                                    onKeyDown={handlePomodoroKeyDown}
                                    autoFocus
                                    data-testid="pomodoro-edit-input"
                                />
                            ) : (
                                <span className="pomodoro-badge">🍅 {pomodoroCount}</span>
                            )}
                        </span>
                        <button className="destroy" data-testid="todo-item-button" onClick={removeItem} />
                    </>
                )}
            </div>
        </li>
    );
});
