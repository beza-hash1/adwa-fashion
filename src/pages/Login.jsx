export default function Login() {
  return (
    <div className="p-10 max-w-md mx-auto">
      <h1 className="text-3xl font-bold mb-6">Login</h1>

      <input
        className="w-full border p-3 mb-3 rounded"
        placeholder="Email"
      />

      <input
        className="w-full border p-3 mb-3 rounded"
        placeholder="Password"
        type="password"
      />

      <button className="w-full bg-black text-white py-3 rounded">
        Login
      </button>
    </div>
  )
}