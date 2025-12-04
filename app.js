"use strict";
// ======================================
// 型定義
// ======================================
// ======================================
// データ管理
// ======================================
let todos = [];
let id = 0;
const app = document.querySelector(".app-container");
const icon = document.querySelector(".icon-svg");
const panel = document.querySelector(".settings-panel");
const hideCompletedCheckbox = document.querySelector('input[name="hide-completed"]');
const moveCompletedCheckbox = document.querySelector('input[name="move-completed"]');
const sortRadios = document.querySelectorAll('input[name="sort"]');
let settings = {
    theme: "light",
    hideCompleted: false,
    moveCompleted: false,
    sort: "created",
};
// ======================================
// 設定の保存・復元
// ======================================
function saveSettings() {
    localStorage.setItem("todo-settings", JSON.stringify(settings));
}
function loadSettings() {
    const raw = localStorage.getItem("todo-settings");
    if (!raw)
        return;
    try {
        const s = JSON.parse(raw);
        settings = { ...settings, ...s };
    }
    catch (e) {
        // ignore malformed
    }
    if (!app)
        return;
    if (settings.theme === "dark")
        app.classList.add("dark");
    else
        app.classList.remove("dark");
    const themeRadios = document.querySelectorAll('input[name="theme"]');
    themeRadios.forEach((r) => {
        if (r.value === settings.theme)
            r.checked = true;
    });
    const hide = document.querySelector('input[name="hide-completed"]');
    const move = document.querySelector('input[name="move-completed"]');
    if (hide)
        hide.checked = settings.hideCompleted;
    if (move)
        move.checked = settings.moveCompleted;
    sortRadios.forEach((r) => {
        if (r.value === settings.sort)
            r.checked = true;
    });
}
// ======================================
// Todo追加
// ======================================
function addTodo(text) {
    todos.push({
        id: id++,
        text: text,
        completed: false,
    });
    save();
    render();
}
// ======================================
// Todo削除
// ======================================
function deleteTodo(targetId) {
    todos = todos.filter((t) => t.id !== targetId);
    save();
    render();
}
function deleteTodoWithUndo(targetId) {
    const todoToDelete = todos.find((t) => t.id === targetId);
    if (!todoToDelete)
        return;
    todos = todos.filter((t) => t.id !== targetId);
    save();
    render();
    showToast("タスクを削除しました", {
        type: "info",
        actionLabel: "元に戻す",
        action: () => {
            todos.push(todoToDelete);
            save();
            render();
            showToast("タスクを復元しました", { type: "success" });
        },
    });
}
// ======================================
// 完了切り替え
// ======================================
function toggleCompleted(targetId) {
    todos = todos.map((t) => t.id === targetId ? { ...t, completed: !t.completed } : t);
    save();
    render();
}
// ======================================
// 一括削除機能
// ======================================
function deleteCompletedTodos() {
    const confirmed = window.confirm("完了済みのタスクをすべて削除します。よろしいですか？");
    if (!confirmed)
        return;
    todos = todos.filter((t) => !t.completed);
    save();
    render();
}
function deleteAllTodos() {
    const confirmed = window.confirm("すべてのタスクを削除します。取り消せません。よろしいですか？");
    if (!confirmed)
        return;
    todos = [];
    save();
    id = 0;
    render();
}
// ======================================
// 保存関数
// ======================================
function save() {
    try {
        if (!Array.isArray(todos)) {
            throw new Error("保存データが配列ではありません");
        }
        const invalid = todos.find((t) => !validateTodo(t));
        if (invalid) {
            throw new Error("不正な形式のTodoが含まれています");
        }
        localStorage.setItem("todos", JSON.stringify(todos));
    }
    catch (e) {
        const message = e instanceof Error ? e.message : String(e);
        showError("データの保存に失敗しました: " + message);
    }
}
function load() {
    try {
        const saved = localStorage.getItem("todos");
        if (!saved)
            return;
        const parsed = JSON.parse(saved);
        if (!Array.isArray(parsed)) {
            throw new Error("保存されたデータが配列ではありません");
        }
        const invalid = parsed.find((t) => !validateTodo(t));
        if (invalid) {
            throw new Error("保存データに不正なTodoが含まれています");
        }
        todos = parsed;
        id = todos.length ? Math.max(...todos.map((t) => t.id)) + 1 : 0;
        loadSettings();
        render();
    }
    catch (e) {
        const message = e instanceof Error ? e.message : String(e);
        showError("データの読み込みに失敗しました: " + message);
        todos = [];
        id = 0;
    }
}
// ======================================
// トースト通知
// ======================================
function ensureToastContainer() {
    let c = document.querySelector(".toast-container");
    if (!c) {
        c = document.createElement("div");
        c.className = "toast-container";
        c.setAttribute("aria-live", "polite");
        c.setAttribute("aria-atomic", "true");
        document.body.appendChild(c);
    }
    return c;
}
function showToast(message, options = {}) {
    const { type = "info", duration = type === "error" ? 5000 : 3000, actionLabel, action, } = options;
    const container = ensureToastContainer();
    const toast = document.createElement("div");
    toast.className = `toast toast-${type}`;
    toast.setAttribute("role", "status");
    const msg = document.createElement("div");
    msg.className = "message";
    msg.textContent = message;
    toast.appendChild(msg);
    if (actionLabel && typeof action === "function") {
        const btn = document.createElement("button");
        btn.className = "action-btn";
        btn.textContent = actionLabel;
        btn.addEventListener("click", (e) => {
            e.stopPropagation();
            try {
                action();
            }
            catch (err) {
                console.error(err);
            }
            removeToast(toast);
        });
        btn.setAttribute("aria-label", actionLabel);
        toast.appendChild(btn);
    }
    container.appendChild(toast);
    let removed = false;
    let remaining = duration;
    let start = Date.now();
    let timer = window.setTimeout(() => removeToast(toast), remaining);
    function pause() {
        clearTimeout(timer);
        remaining -= Date.now() - start;
    }
    function resume() {
        start = Date.now();
        timer = window.setTimeout(() => removeToast(toast), remaining);
    }
    toast.addEventListener("mouseenter", pause);
    toast.addEventListener("mouseleave", resume);
    function removeToast(el) {
        if (removed)
            return;
        removed = true;
        if (el.parentNode)
            el.parentNode.removeChild(el);
    }
    return { remove: () => removeToast(toast) };
}
function showError(message) {
    console.error("[エラー]", message);
    showToast(message, { type: "error", duration: 5000 });
}
// ======================================
// データの検証
// ======================================
function validateTodo(todo) {
    if (!todo || typeof todo !== "object")
        return false;
    const t = todo;
    if (typeof t.id !== "number")
        return false;
    if (typeof t.text !== "string")
        return false;
    if (typeof t.completed !== "boolean")
        return false;
    if (t.text.trim().length === 0)
        return false;
    return true;
}
// ======================================
// 描画
// ======================================
function render() {
    const list = document.getElementById("todo-list");
    if (!list)
        return;
    list.innerHTML = "";
    let listToRender = [...todos];
    if (settings.hideCompleted) {
        listToRender = listToRender.filter((t) => !t.completed);
    }
    if (settings.moveCompleted) {
        listToRender = [
            ...listToRender.filter((t) => !t.completed),
            ...listToRender.filter((t) => t.completed),
        ];
    }
    if (settings.sort === "az") {
        listToRender.sort((a, b) => a.text.localeCompare(b.text, "ja"));
    }
    listToRender.forEach((todo) => {
        const li = document.createElement("li");
        li.classList.add("todo-card");
        if (todo.completed)
            li.classList.add("completed");
        const check = document.createElement("input");
        check.type = "checkbox";
        check.classList.add("todo-check");
        check.checked = todo.completed;
        check.addEventListener("change", () => {
            toggleCompleted(todo.id);
        });
        const textEl = document.createElement("span");
        textEl.classList.add("task-text");
        textEl.textContent = todo.text;
        const menuBtn = document.createElement("button");
        menuBtn.classList.add("todo-menu-btn");
        menuBtn.textContent = "⋮";
        menuBtn.setAttribute("aria-haspopup", "true");
        menuBtn.setAttribute("aria-expanded", "false");
        const menu = document.createElement("div");
        menu.classList.add("todo-menu");
        menu.setAttribute("role", "menu");
        menu.setAttribute("aria-hidden", "true");
        menu.id = `todo-menu-${todo.id}`;
        menu.setAttribute("aria-labelledby", `todo-menu-btn-${todo.id}`);
        menu.tabIndex = -1;
        const deleteBtn = document.createElement("button");
        deleteBtn.classList.add("delete-btn");
        deleteBtn.textContent = "削除";
        deleteBtn.setAttribute("role", "menuitem");
        deleteBtn.tabIndex = 0;
        menu.appendChild(deleteBtn);
        menuBtn.id = `todo-menu-btn-${todo.id}`;
        menuBtn.setAttribute("aria-controls", menu.id);
        li.appendChild(menuBtn);
        li.appendChild(menu);
        menuBtn.addEventListener("click", (e) => {
            e.stopPropagation();
            const isShown = menu.classList.toggle("show");
            menu.setAttribute("aria-hidden", isShown ? "false" : "true");
            menuBtn.setAttribute("aria-expanded", isShown ? "true" : "false");
            if (isShown) {
                try {
                    deleteBtn.focus();
                }
                catch (err) {
                    menu.focus();
                }
            }
        });
        deleteBtn.addEventListener("click", (e) => {
            e.stopPropagation();
            deleteTodoWithUndo(todo.id);
        });
        deleteBtn.addEventListener("keydown", (e) => {
            const isActivateKey = e.key === "Enter" ||
                e.key === " " ||
                e.key === "Spacebar" ||
                e.code === "Space";
            if (isActivateKey) {
                e.preventDefault();
                deleteTodoWithUndo(todo.id);
            }
        });
        li.appendChild(check);
        li.appendChild(textEl);
        list.appendChild(li);
    });
}
// ======================================
// イベントリスナ登録
// ======================================
const addBtn = document.getElementById("add-btn");
const todoInput = document.getElementById("todo-input");
if (addBtn) {
    addBtn.addEventListener("click", () => {
        if (!todoInput)
            return;
        const value = todoInput.value.trim();
        if (value === "")
            return;
        addTodo(value);
        todoInput.value = "";
        todoInput.focus();
    });
}
if (todoInput) {
    todoInput.addEventListener("keydown", (e) => {
        if (e.key === "Enter") {
            e.preventDefault();
            const value = e.target instanceof HTMLInputElement ? e.target.value.trim() : "";
            if (!value)
                return;
            addTodo(value);
            if (e.target instanceof HTMLInputElement) {
                e.target.value = "";
            }
        }
    });
}
if (icon) {
    icon.addEventListener("click", (e) => {
        e.stopPropagation();
        if (panel)
            panel.classList.add("open");
    });
}
if (app) {
    app.addEventListener("click", (e) => {
        if (panel &&
            icon &&
            !(panel.contains(e.target) || icon.contains(e.target))) {
            panel.classList.remove("open");
        }
        document
            .querySelectorAll(".todo-menu.show")
            .forEach((m) => m.classList.remove("show"));
    });
}
document.querySelectorAll('input[name="theme"]').forEach((radio) => {
    radio.addEventListener("change", (e) => {
        const target = e.target;
        settings.theme = target.value;
        saveSettings();
        if (app) {
            if (target.value === "dark")
                app.classList.add("dark");
            else
                app.classList.remove("dark");
        }
    });
});
if (hideCompletedCheckbox) {
    hideCompletedCheckbox.addEventListener("change", () => {
        settings.hideCompleted = hideCompletedCheckbox.checked;
        saveSettings();
        render();
    });
}
if (moveCompletedCheckbox) {
    moveCompletedCheckbox.addEventListener("change", () => {
        settings.moveCompleted = moveCompletedCheckbox.checked;
        saveSettings();
        render();
    });
}
sortRadios.forEach((radio) => {
    radio.addEventListener("change", () => {
        settings.sort = radio.value;
        saveSettings();
        render();
    });
});
const deleteCompletedBtn = document.getElementById("delete-completed-btn");
if (deleteCompletedBtn) {
    deleteCompletedBtn.addEventListener("click", () => {
        deleteCompletedTodos();
    });
}
const deleteAllBtn = document.getElementById("delete-all-btn");
if (deleteAllBtn) {
    deleteAllBtn.addEventListener("click", () => {
        deleteAllTodos();
    });
}
window.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
        if (panel)
            panel.classList.remove("open");
        document.querySelectorAll(".todo-menu.show").forEach((m) => {
            m.classList.remove("show");
            m.setAttribute("aria-hidden", "true");
            const btn = document.querySelector(`[aria-controls="${m.id}"]`);
            if (btn)
                btn.setAttribute("aria-expanded", "false");
        });
    }
});
window.addEventListener("DOMContentLoaded", load);
loadSettings();
//# sourceMappingURL=app.js.map