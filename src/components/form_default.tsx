export default function FormWithoutReactHookForm() {
  return (
    <form className="flex flex-col gap-y-2">
      <input type="email" placeholder="Email" className="px-4 py-2 rounded" />
      <input
        type="password"
        placeholder="Password"
        className="px-4 py-2 rounded"
      />
      <input
        type="password"
        placeholder="Confirm password"
        className="px-4 py-2 rounded"
      />
      <button
        type="submit"
        className="bg-zinc-900 disabled:bg-zinc-500 
    transition text-white rounded py-2 px-3"
      >
        Submit
      </button>
    </form>
  );
}
