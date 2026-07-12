import { login, signup } from "./actions";

export default function LoginPage() {
  return (
    <form className="max-w-sm mx-auto mt-20 flex flex-col gap-3">
      <h1 className="text-xl font-semibold mb-2">Masuk ke Kontrakan App</h1>
      <input
        name="email"
        type="email"
        placeholder="Email"
        required
        className="border rounded px-3 py-2"
      />
      <input
        name="password"
        type="password"
        placeholder="Password"
        required
        className="border rounded px-3 py-2"
      />
      <div className="flex gap-2">
        <button formAction={login} className="border rounded px-3 py-2 flex-1">
          Masuk
        </button>
        <button formAction={signup} className="border rounded px-3 py-2 flex-1">
          Daftar
        </button>
      </div>
    </form>
  );
}
