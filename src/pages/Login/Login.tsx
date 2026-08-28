import { zodResolver } from "@hookform/resolvers/zod"
import {
  ArrowRight,
  GraduationCap,
  LoaderCircle,
  Mail,
} from "lucide-react"
import { useForm } from "react-hook-form"
import { Link, useNavigate } from "react-router"
import { toast } from "sonner"
import * as z from "zod"

import googleLogo from "@/assets/logos/google.png"
import loginImage from "@/assets/login-image.png"
import CredentialLogin from "@/components/CredentialLogin"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
} from "@/components/ui/card"
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form"
import { Input } from "@/components/ui/input"
import PasswordInput from "@/components/ui/PasswordInput"
import { useLoginMutation } from "@/redux/features/auth/auth.api"

// Login form validation
const formSchema = z.object({
  email: z.string().email("Enter a valid email address"),
  password: z.string().min(6, "Password must be at least 6 characters"),
})

type LoginFormValues = z.infer<typeof formSchema>

function getLoginErrorMessage(error: unknown) {
  if (error instanceof Error && error.message) {
    return error.message
  }

  if (typeof error === "object" && error !== null && "data" in error) {
    const data = (error as { data?: unknown }).data

    if (typeof data === "string") {
      return data
    }

    if (typeof data === "object" && data !== null && "message" in data) {
      const message = (data as { message?: unknown }).message
      if (typeof message === "string") {
        return message
      }
    }
  }

  return "We could not sign you in. Please check your details and try again."
}

export default function LoginCard() {
  const [login, { isLoading }] = useLoginMutation()
  const navigate = useNavigate()

  const form = useForm<LoginFormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      email: "",
      password: "",
    },
  })

  const onSubmit = async (data: LoginFormValues) => {
    try {
      await login(data).unwrap()
      toast.success("Signed in successfully")
      navigate("/")
    } catch (error: unknown) {
      toast.error(getLoginErrorMessage(error))
    }
  }

  return (
    <main className="relative isolate min-h-svh overflow-hidden bg-[radial-gradient(circle_at_78%_18%,rgba(186,230,253,0.78),transparent_31%),linear-gradient(135deg,#ffffff_5%,#f0f9ff_54%,#dff4ff_100%)] text-slate-950">
      {/* Sky background ornaments */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-72 -top-72 size-[48rem] rounded-full border-[5rem] border-sky-300/35"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-72 -left-72 size-[44rem] rounded-full border-[5rem] border-sky-300/30"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-80 -right-72 size-[46rem] rounded-full border-[5rem] border-sky-300/30"
      />

      <div className="relative z-10 mx-auto grid min-h-svh w-full max-w-[1600px] lg:grid-cols-[minmax(430px,0.88fr)_minmax(0,1.12fr)]">
        {/* Login panel */}
        <section className="flex px-5 py-6 sm:px-10 sm:py-8 lg:px-12 xl:px-20">
          <div className="mx-auto flex w-full max-w-[560px] flex-col">
            <header className="flex items-center justify-between gap-4">
              <Link
                to="/"
                className="group inline-flex items-center gap-3 rounded-lg outline-none focus-visible:ring-2 focus-visible:ring-sky-500 focus-visible:ring-offset-4"
                aria-label="Go to EduTech home"
              >
                <span className="grid size-11 place-items-center rounded-xl bg-sky-500 text-white shadow-[0_8px_22px_rgba(14,165,233,0.28)] transition-transform duration-200 group-hover:-translate-y-0.5">
                  <GraduationCap className="size-6" aria-hidden="true" />
                </span>
                <span className="text-2xl font-extrabold tracking-[-0.04em] text-slate-950">
                  Edu<span className="text-sky-500">Tech</span>
                </span>
              </Link>

              <div className="[&_button]:h-9 [&_button]:border-sky-200! [&_button]:bg-sky-50! [&_button]:px-3 [&_button]:text-xs [&_button]:font-semibold [&_button]:text-sky-800! [&_button]:shadow-none! hover:[&_button]:bg-sky-100! sm:[&_button]:px-4 sm:[&_button]:text-sm">
                <CredentialLogin />
              </div>
            </header>

            <div className="flex flex-1 items-center py-8 lg:py-10">
              <Card className="w-full gap-0 overflow-hidden rounded-[28px] border border-white/80 bg-white py-0 shadow-[0_26px_70px_-24px_rgba(2,132,199,0.30)] ring-1 ring-sky-100/70">
                <CardHeader className="gap-2 px-6 pb-5 pt-7 text-left sm:px-9 sm:pb-6 sm:pt-9">
                  <h1 className="text-[2rem] font-extrabold leading-tight tracking-[-0.045em] text-slate-950 sm:text-[2.4rem]">
                    Welcome <span className="text-sky-500">back!</span>
                  </h1>
                  <p className="text-base text-slate-500">
                    Continue your learning journey.
                  </p>
                </CardHeader>

                <CardContent className="px-6 sm:px-9">
                  <Form {...form}>
                    <form
                      onSubmit={form.handleSubmit(onSubmit)}
                      className="space-y-5"
                      noValidate
                    >
                      {/* Email field */}
                      <FormField
                        control={form.control}
                        name="email"
                        render={({ field }) => (
                          <FormItem className="gap-2">
                            <FormLabel className="text-sm font-semibold text-slate-800">
                              Email address
                            </FormLabel>
                            <div className="relative">
                              <Mail
                                aria-hidden="true"
                                className="pointer-events-none absolute left-4 top-1/2 z-10 size-5 -translate-y-1/2 text-slate-400"
                              />
                              <FormControl>
                                <Input
                                  type="email"
                                  autoComplete="email"
                                  placeholder="you@example.com"
                                  className="h-13 rounded-xl border-slate-200 bg-white! pl-12 pr-4 text-base text-slate-900 shadow-none placeholder:text-slate-400 focus-visible:border-sky-500 focus-visible:ring-sky-500/20 md:text-sm"
                                  {...field}
                                />
                              </FormControl>
                            </div>
                            <FormMessage className="text-xs" />
                          </FormItem>
                        )}
                      />

                      {/* Password field */}
                      <FormField
                        control={form.control}
                        name="password"
                        render={({ field }) => (
                          <FormItem className="gap-2">
                            <div className="flex items-center justify-between gap-4">
                              <FormLabel className="text-sm font-semibold text-slate-800">
                                Password
                              </FormLabel>
                              <button
                                type="button"
                                onClick={() =>
                                  toast.info(
                                    "Password recovery is not available yet.",
                                  )
                                }
                                className="rounded-md text-sm font-semibold text-sky-700 outline-none transition-colors hover:text-sky-800 focus-visible:ring-2 focus-visible:ring-sky-600 focus-visible:ring-offset-2"
                              >
                                Forgot password?
                              </button>
                            </div>
                            <FormControl>
                              <PasswordInput
                                autoComplete="current-password"
                                placeholder="••••••••"
                                className="h-13 rounded-xl border-slate-200 bg-white! px-4 pr-12 text-base text-slate-900 shadow-none placeholder:text-slate-400 focus-visible:border-sky-500 focus-visible:ring-sky-500/20 md:text-sm"
                                {...field}
                              />
                            </FormControl>
                            <FormMessage className="text-xs" />
                          </FormItem>
                        )}
                      />

                      {/* Primary action */}
                      <Button
                        type="submit"
                        disabled={isLoading}
                        className="h-13 w-full rounded-xl bg-sky-600 text-base font-bold text-white shadow-[0_12px_25px_-10px_rgba(2,132,199,0.85)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-sky-700 hover:shadow-[0_16px_30px_-12px_rgba(2,132,199,0.9)] focus-visible:ring-sky-600/40 active:translate-y-0"
                      >
                        {isLoading ? (
                          <>
                            <LoaderCircle
                              className="size-5 animate-spin"
                              aria-hidden="true"
                            />
                            Signing in...
                          </>
                        ) : (
                          <>
                            Sign in
                            <ArrowRight className="size-5" aria-hidden="true" />
                          </>
                        )}
                      </Button>
                    </form>
                  </Form>
                </CardContent>

                <CardFooter className="flex-col gap-4 px-6 pb-7 pt-6 sm:px-9 sm:pb-9">
                  <div className="flex w-full items-center gap-4" aria-hidden="true">
                    <span className="h-px flex-1 bg-slate-200" />
                    <span className="text-xs font-medium text-slate-500">
                      or continue with
                    </span>
                    <span className="h-px flex-1 bg-slate-200" />
                  </div>

                  <button
                    type="button"
                    className="flex h-12 w-full items-center justify-center rounded-xl border border-slate-300 bg-white transition-colors hover:border-sky-300 hover:bg-sky-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500/25"
                  >
                    <img
                      src={googleLogo}
                      alt="Continue with Google"
                      className="h-5 w-auto object-contain"
                    />
                  </button>

                  <p className="text-center text-sm text-slate-500">
                    New here?{" "}
                    <Link
                      to="/register"
                      className="rounded font-semibold text-sky-700 outline-none transition-colors hover:text-sky-800 hover:underline focus-visible:ring-2 focus-visible:ring-sky-600 focus-visible:ring-offset-2"
                    >
                      Create an account
                    </Link>
                  </p>
                </CardFooter>
              </Card>
            </div>
          </div>
        </section>

        {/* Learning story panel */}
        <aside className="relative hidden min-h-svh flex-col items-center justify-center overflow-hidden px-8 py-10 lg:flex xl:px-14">
          <div
            aria-hidden="true"
            className="absolute left-[3%] top-[32%] h-[61%] w-[94%] rounded-[50%] bg-sky-200/60"
          />

          <div className="relative z-10 w-full max-w-3xl text-center">
            <h2 className="whitespace-nowrap text-[clamp(2.75rem,3.5vw,4rem)] font-black leading-[1.02] tracking-[-0.055em] text-slate-950">
              Learn. <span className="relative text-sky-500">Grow.</span>{" "}
              <span className="relative inline-block">
                Succeed.
                <span
                  aria-hidden="true"
                  className="absolute -bottom-4 right-1 block h-1.5 w-20 -rotate-2 rounded-full bg-sky-500"
                />
              </span>
            </h2>
            <p className="mx-auto mt-8 max-w-2xl text-base leading-7 text-slate-600 xl:text-lg">
              Access quality courses, track your progress, and achieve your
              goals with EduTech.
            </p>
          </div>

          <div className="relative z-10 mt-4 flex w-full max-w-[700px] flex-1 items-start justify-center pb-[clamp(3rem,7vh,5.5rem)]">
            <div className="absolute inset-x-[10%] bottom-[12%] h-16 rounded-[50%] bg-sky-400/20 blur-2xl" />
            <img
              src={loginImage}
              alt="A study lamp illuminating books, a graduation cap, and a green plant"
              className="relative max-h-[47vh] w-full max-w-[690px] object-contain drop-shadow-[0_24px_30px_rgba(2,132,199,0.16)] [mask-image:radial-gradient(ellipse_93%_88%_at_50%_52%,black_58%,transparent_100%)]"
            />
          </div>
        </aside>
      </div>
    </main>
  )
}
