import Link from "next/link";

export default function LoginPage() {
  const INPUTCLASSES =
    "bg-white inset-shadow-neutral-400 inset-shadow-sm w-full h-4 rounded-md p-1 text-sm text-black";
  return (
    <div className="w-full h-fit p-4 sm:p-8 scheme-login" dir="rtl">
        <div className="w-full h-fit flex items-end rounded-t-md md:w-200 m-auto">
          <div className="w-full h-11.5 bg-2/50 rounded-tr-sm content-center"><Link href="/login" className="m-auto text-center content-center h-full block">ورود</Link></div>
          <div className="w-full h-12 bg-2 rounded-tl-sm content-center"><Link href="/signup" className="m-auto text-center content-center h-full block">ثبت نام</Link></div>
        </div>
      <div className="flex flex-col items-center gap-2 w-full md:w-200 m-auto p-4 bg-2 rounded-b-sm drop-shadow-2/90 drop-shadow-sm">
        
        <span dir="rtl" className="text-lg mb-1 md:mb-2 md:text-2xl">
          ثبت نام!
        </span>
        <label htmlFor="username" dir="rtl">نام کاربری:</label>
        <input id="username" className={INPUTCLASSES} />
        <label htmlFor="password" dir="rtl">رمز ورود:</label>
        <input id="password" type="password" className={INPUTCLASSES} />
        <button
          id="submit"
          className="w-16 mt-2 h-12 bg-4 rounded-lg border-1 hover:scale-105 transition-transform border text-1"
        >
          ثبت نام
        </button>
      </div>
    </div>
  );
}
