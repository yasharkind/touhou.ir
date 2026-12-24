import Link from "next/link";

function UInput({ htmlFor, title, id }) {
  const INPUTCLASSES =
    "bg-white inset-shadow-neutral-400 inset-shadow-sm w-full h-4 lg:h-8 rounded-md p-1 lg:p-2 text-sm lg:text-md text-black";
  return (
    <>
      <label className="lg:text-2xl" htmlFor={htmlFor} dir="rtl">
        {title}
      </label>
      <input id={id} className={INPUTCLASSES} />
    </>
  );
}

export default function UserForm({ scheme, activeTab, title }) {
  return (
    <div className={`w-full h-fit p-4 lg:p-8 scheme-${scheme}`} dir="rtl">
      <div className="w-full h-fit flex items-end rounded-t-md lg:w-200 m-auto">
        <div
          className={`w-full ${activeTab == "ورود" ? "h-12 lg:h-24 bg-2" : "h-11.5 lg:h-23 bg-2/50"} rounded-tr-sm lg:rounded-tr-xl content-center`}
        >
          <Link
            href="/login"
            className="m-auto lg:text-2xl h-full content-center text-center block"
          >
            ورود
          </Link>
        </div>
        <div
          className={`w-full ${activeTab == "ثبت نام" ? "h-12 lg:h-24 bg-2" : "h-11.5 lg:h-23 bg-2/50"} rounded-tl-sm lg:rounded-tl-xl content-center`}
        >
          <Link
            href="/signup"
            className="m-auto h-full lg:text-2xl content-center text-center block"
          >
            ثبت نام
          </Link>
        </div>
      </div>
      <div className="flex flex-col items-center gap-2 lg:gap-4 w-full lg:w-200 m-auto p-4 lg:p-8 bg-2 rounded-b-sm drop-shadow-2/90 drop-shadow-sm">
        <span dir="rtl" className="text-lg mb-1 lg:mb-2 lg:text-4xl">
          {title}
        </span>
      <UInput htmlFor="usermame" title="نام کاربری:" id="username"/>
      <UInput htmlFor="password" title="رمز ورود:" id="password"/>
        <button
          id="submit"
          className="w-16 lg:w-20 mt-2 h-12 lg:h-16 bg-4 lg:text-2xl rounded-lg border-1 hover:scale-105 transition-transform border text-1"
        >
          {title}
        </button>
      </div>
    </div>
  );
}
