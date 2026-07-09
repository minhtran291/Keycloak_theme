export default function Header() {
    return (
        <header className="h-14 bg-black text-white flex items-center px-6">
            <button
                type="button"
                className="text-2xl font-bold cursor-pointer"
                onClick={() => {
                    window.location.href = "http://localhost:3000";
                }}>
                My App
            </button>
        </header>
    )
}