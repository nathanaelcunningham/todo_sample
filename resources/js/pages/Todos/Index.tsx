import { Form, Head, Link, router } from '@inertiajs/react';

type TodoStatus = 'pending' | 'in_progress' | 'done';

interface Todo {
    id: number;
    value: string;
    status: TodoStatus;
}

interface Props {
    todos: Todo[];
    statuses: TodoStatus[];
}

const statusLabels: Record<TodoStatus, string> = {
    pending: 'Pending',
    in_progress: 'In progress',
    done: 'Done',
};

export default function TodosIndex({ todos, statuses }: Props) {
    function changeStatus(todo: Todo, status: TodoStatus) {
        router.patch(`/todos/${todo.id}`, { status }, { preserveScroll: true });
    }

    return (
        <>
            <Head title="Todos" />

            <div className="flex min-h-screen flex-col items-center bg-[#FDFDFC] p-6 text-[#1b1b18] lg:p-8 dark:bg-[#0a0a0a] dark:text-[#EDEDEC]">
                <main className="flex w-full max-w-xl flex-col gap-6 rounded-lg bg-white p-6 shadow-[inset_0px_0px_0px_1px_rgba(26,26,0,0.16)] lg:p-10 dark:bg-[#161615] dark:shadow-[inset_0px_0px_0px_1px_#fffaed2d]">
                    <div className="flex items-center justify-between">
                        <h1 className="text-lg font-semibold">Todos</h1>
                        <Link
                            href="/"
                            className="text-sm text-[#706f6c] underline underline-offset-4 dark:text-[#A1A09A]"
                        >
                            Home
                        </Link>
                    </div>

                    <Form action="/todos" method="post" resetOnSuccess className="flex flex-col gap-1">
                        {({ errors, processing }) => (
                            <>
                                <div className="flex gap-2">
                                    <input
                                        type="text"
                                        name="value"
                                        placeholder="What needs doing?"
                                        aria-label="New todo"
                                        className="grow rounded-sm border border-[#e3e3e0] bg-transparent px-3 py-1.5 text-sm dark:border-[#3E3E3A]"
                                    />
                                    <button
                                        type="submit"
                                        disabled={processing}
                                        className="rounded-sm border border-black bg-[#1b1b18] px-4 py-1.5 text-sm text-white hover:bg-black disabled:opacity-50 dark:border-[#eeeeec] dark:bg-[#eeeeec] dark:text-[#1C1C1A]"
                                    >
                                        Add
                                    </button>
                                </div>
                                {errors.value && <p className="text-sm text-red-600">{errors.value}</p>}
                            </>
                        )}
                    </Form>

                    {todos.length === 0 ? (
                        <p className="text-sm text-[#706f6c] dark:text-[#A1A09A]">No todos yet.</p>
                    ) : (
                        <ul className="flex flex-col divide-y divide-[#e3e3e0] dark:divide-[#3E3E3A]">
                            {todos.map((todo) => (
                                <li key={todo.id} className="flex items-center justify-between gap-4 py-2">
                                    <span
                                        className={
                                            todo.status === 'done' ? 'text-sm text-[#706f6c] line-through' : 'text-sm'
                                        }
                                    >
                                        {todo.value}
                                    </span>
                                    <select
                                        value={todo.status}
                                        onChange={(event) => changeStatus(todo, event.target.value as TodoStatus)}
                                        aria-label={`Status of ${todo.value}`}
                                        className="rounded-sm border border-[#e3e3e0] bg-transparent px-2 py-1 text-sm dark:border-[#3E3E3A] dark:bg-[#161615]"
                                    >
                                        {statuses.map((status) => (
                                            <option key={status} value={status}>
                                                {statusLabels[status]}
                                            </option>
                                        ))}
                                    </select>
                                </li>
                            ))}
                        </ul>
                    )}
                </main>
            </div>
        </>
    );
}
