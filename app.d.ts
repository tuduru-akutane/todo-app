interface Todo {
    id: number;
    text: string;
    completed: boolean;
}
interface Settings {
    theme: "light" | "dark";
    hideCompleted: boolean;
    moveCompleted: boolean;
    sort: "created" | "az";
}
interface ToastOptions {
    type?: "info" | "success" | "error";
    duration?: number;
    actionLabel?: string;
    action?: () => void;
}
interface ToastReturn {
    remove: () => void;
}
declare let todos: Todo[];
declare let id: number;
declare const app: HTMLElement | null;
declare const icon: SVGElement | null;
declare const panel: HTMLElement | null;
declare const hideCompletedCheckbox: HTMLInputElement | null;
declare const moveCompletedCheckbox: HTMLInputElement | null;
declare const sortRadios: NodeListOf<HTMLInputElement>;
declare let settings: Settings;
declare function saveSettings(): void;
declare function loadSettings(): void;
declare function addTodo(text: string): void;
declare function deleteTodo(targetId: number): void;
declare function deleteTodoWithUndo(targetId: number): void;
declare function toggleCompleted(targetId: number): void;
declare function deleteCompletedTodos(): void;
declare function deleteAllTodos(): void;
declare function save(): void;
declare function load(): void;
declare function ensureToastContainer(): HTMLElement;
declare function showToast(message: string, options?: ToastOptions): ToastReturn;
declare function showError(message: string): void;
declare function validateTodo(todo: unknown): todo is Todo;
declare function render(): void;
declare const addBtn: HTMLButtonElement | null;
declare const todoInput: HTMLInputElement | null;
declare const deleteCompletedBtn: HTMLButtonElement | null;
declare const deleteAllBtn: HTMLButtonElement | null;
//# sourceMappingURL=app.d.ts.map