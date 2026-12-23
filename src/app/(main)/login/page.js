export default function LoginPage() {
    const INPUTCLASSES = "bg-white inset-shadow-neutral-400 inset-shadow-sm w-full h-4 rounded-md p-1 text-sm text-black"
    return <div className="w-full h-fit p-4 sm:p-8 scheme-login">
        <form className="flex flex-col items-center gap-2 w-full md:w-200 m-auto p-4 bg-2 rounded-sm drop-shadow-2/90 drop-shadow-sm">
            <span dir="rtl" className="text-lg mb-1 md:mb-2 md:text-2xl">ورود!</span>
            <span dir="rtl">نام کاربری:</span>
            <input id="username" className={INPUTCLASSES}/>
            <span dir="rtl">رمز ورود:</span>
            <input id="password" type="password" className={INPUTCLASSES}/>
            <button id="submit" className="w-16 mt-2 h-12 bg-4 rounded-lg border-1 hover:scale-105 transition-transform border text-1">ورود</button>
        </form>
    </div>
}
