import Image from "next/image";
import Link from "next/link";

const highlights = [
  {
    title: "Real-time Matching",
    body: "Post a task and connect with nearby skilled workers quickly.",
  },
  {
    title: "Verified Talent",
    body: "Identity and credential checks help homeowners choose with confidence.",
  },
  {
    title: "Hyper-local Focus",
    body: "Find help in your neighborhood when time matters most.",
  },
];

const logoSrc = "/skillhat_logo_v2.png";

export default function Home() {
  return (
    <main className="min-h-screen overflow-x-hidden bg-slate-50 text-slate-900">
      <div className="absolute left-1/2 top-[-12rem] -z-0 h-[26rem] w-[26rem] -translate-x-1/2 rounded-full bg-cyan-300/35 blur-3xl" />
      <div className="absolute right-[-8rem] top-[22rem] -z-0 h-[22rem] w-[22rem] rounded-full bg-emerald-300/35 blur-3xl" />

      <section className="relative z-10 mx-auto flex w-full max-w-6xl flex-col px-6 pb-16 pt-8 sm:px-10 lg:px-12">
        <header className="mb-14 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Image
              src={logoSrc}
              alt="SkillHat logo"
              width={64}
              height={64}
              priority
              className="rounded-lg"
            />
            <span className="text-3xl font-bold tracking-tight sm:text-4xl">SkillHat</span>
          </div>
          <Link
            href="/register"
            className="rounded-full border border-slate-300 bg-white px-5 py-2 text-sm font-semibold shadow-sm transition hover:border-cyan-500 hover:text-cyan-700"
          >
            Register
          </Link>
        </header>

        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-14">
          <div>
            <p className="mb-3 inline-flex rounded-full border border-cyan-200 bg-cyan-50 px-3 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-cyan-700">
              Local help, when needed
            </p>
            <h1 className="text-balance text-4xl font-extrabold leading-tight sm:text-5xl lg:text-6xl">
              A faster way to hire trusted workers in your area.
            </h1>
            <p className="mt-5 max-w-xl text-pretty text-base leading-7 text-slate-600 sm:text-lg">
              SkillHat connects homeowners with skilled tradespeople for urgent and everyday domestic tasks through a clear, secure, and real-time experience.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link
                href="/register"
                className="rounded-xl bg-slate-900 px-6 py-3 text-center text-sm font-semibold text-white transition hover:bg-slate-800"
              >
                Create Account
              </Link>
              <Link
                href="/register?role=WORKER"
                className="rounded-xl border border-slate-300 bg-white px-6 py-3 text-center text-sm font-semibold text-slate-800 transition hover:border-cyan-500 hover:text-cyan-700"
              >
                Join as Worker
              </Link>
            </div>
          </div>

          <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-xl shadow-slate-200/60 sm:p-8">
            <h2 className="text-lg font-semibold">Why people choose SkillHat</h2>
            <ul className="mt-5 space-y-4">
              {highlights.map((item) => (
                <li key={item.title} className="rounded-2xl border border-slate-100 bg-slate-50 p-4">
                  <h3 className="font-semibold text-slate-900">{item.title}</h3>
                  <p className="mt-1 text-sm leading-6 text-slate-600">{item.body}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </main>
  );
}