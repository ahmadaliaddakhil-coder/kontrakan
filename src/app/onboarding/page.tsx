import { createHouse, joinHouse } from "./actions";

export default function OnboardingPage() {
  return (
    <div className="max-w-sm mx-auto mt-20 flex flex-col gap-6">
      <form className="flex flex-col gap-2">
        <h2 className="font-semibold">Buat kontrakan baru</h2>
        <input
          name="name"
          placeholder="Nama kontrakan"
          required
          className="border rounded px-3 py-2"
        />
        <input
          name="displayName"
          placeholder="Nama kamu"
          required
          className="border rounded px-3 py-2"
        />
        <button formAction={createHouse} className="border rounded px-3 py-2">
          Buat
        </button>
      </form>

      <form className="flex flex-col gap-2">
        <h2 className="font-semibold">Sudah punya kode kontrakan?</h2>
        <input
          name="houseId"
          placeholder="House ID"
          required
          className="border rounded px-3 py-2"
        />
        <input
          name="displayName"
          placeholder="Nama kamu"
          required
          className="border rounded px-3 py-2"
        />
        <button formAction={joinHouse} className="border rounded px-3 py-2">
          Gabung
        </button>
      </form>
    </div>
  );
}
