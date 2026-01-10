import LoginButton from "@/app/components/LoginButton";

export default function HomePage() {
  return (
    <main className="p-6">
      <h1 className="text-2xl font-bold mb-4">Indieplay</h1>

      {/* 🔴 テスト用 */}
      <p className="text-red-600 font-bold">
        THIS IS TEST FROM CODE
      </p>

      <LoginButton />
    </main>
  );
}
