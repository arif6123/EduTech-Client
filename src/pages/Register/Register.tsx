import { zodResolver } from "@hookform/resolvers/zod"
import { ArrowRight, LoaderCircle, Mail, Phone, User } from "lucide-react"
import { useForm } from "react-hook-form"
import { Link, useNavigate } from "react-router"
import { toast } from "sonner"
import * as z from "zod"

import googleLogo from "@/assets/logos/google.png"
import loginImage from "@/assets/login-image.png"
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
import { useRegisterMutation } from "@/redux/features/auth/auth.api"

const registerSchema = z
  .object({
    name: z.string().trim().min(2, "Name must be at least 2 characters"),
    phone: z
      .string()
      .trim()
      .min(10, "Phone number is too short")
      .max(15, "Phone number is too long"),
    email: z
      .string()
      .trim()
      .email("Enter a valid email address")
      .max(255, "Email is too long"),
    password: z.string().min(6, "Password must be at least 6 characters"),
    confirmPassword: z
      .string()
      .min(6, "Confirm password must be at least 6 characters"),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords do not match",
    path: ["confirmPassword"],
  })

type RegisterFormValues = z.infer<typeof registerSchema>

function getRegisterErrorMessage(error: unknown) {
  if (error instanceof Error && error.message) return error.message

  if (typeof error === "object" && error !== null && "data" in error) {
    const data = (error as { data?: unknown }).data
    if (typeof data === "string") return data
    if (typeof data === "object" && data !== null && "message" in data) {
      const message = (data as { message?: unknown }).message
      if (typeof message === "string") return message
    }
  }

  return "We could not create your account. Please try again."
}

export default function Register() {
  const [register, { isLoading }] = useRegisterMutation()
  const navigate = useNavigate()

  const form = useForm<RegisterFormValues>({
    resolver: zodResolver(registerSchema),
    defaultValues: {
      name: "",
      email: "",
      phone: "",
      password: "",
      confirmPassword: "",
    },
  })

  const onSubmit = async (data: RegisterFormValues) => {
    try {
      await register({
        name: data.name.trim(),
        email: data.email.trim(),
        phone: data.phone.trim(),
        password: data.password,
      }).unwrap()
      toast.success("Account created successfully")
      navigate("/login")
    } catch (error: unknown) {
      toast.error(getRegisterErrorMessage(error))
    }
  }

  const inputClassName =
    "h-13 rounded-xl border-slate-200 bg-white! pl-12 pr-4 text-base text-slate-900 shadow-none placeholder:text-slate-400 focus-visible:border-sky-500 focus-visible:ring-sky-500/20 md:text-sm"
  const passwordClassName =
    "h-13 rounded-xl border-slate-200 bg-white! px-4 pr-12 text-base text-slate-900 shadow-none placeholder:text-slate-400 focus-visible:border-sky-500 focus-visible:ring-sky-500/20 md:text-sm"

  return (
    <main className="min-h-svh bg-white text-slate-950">
      <div className="mx-auto grid min-h-svh w-full max-w-[1600px] lg:grid-cols-[minmax(430px,0.88fr)_minmax(0,1.12fr)]">
        {/* Registration panel */}
        <section className="flex px-5 py-6 sm:px-10 sm:py-8 lg:px-12 xl:px-20">
          <div className="mx-auto flex w-full max-w-[560px] flex-col">
            <div className="flex flex-1 items-center py-8 lg:py-10">
              <Card className="w-full gap-0 overflow-hidden rounded-[28px] border border-white/80 bg-white py-0 shadow-[0_26px_70px_-24px_rgba(2,132,199,0.30)] ring-1 ring-sky-100/70">
                <CardHeader className="gap-2 px-6 pb-5 pt-7 text-left sm:px-9 sm:pb-6 sm:pt-9">
                  <h1 className="text-[2rem] font-extrabold leading-tight tracking-[-0.045em] text-slate-950 sm:text-[2.4rem]">
                    Create your <span className="text-sky-500">account</span>
                  </h1>
                </CardHeader>

                <CardContent className="px-6 sm:px-9">
                  <Form {...form}>
                    <form
                      onSubmit={form.handleSubmit(onSubmit)}
                      className="space-y-4"
                      noValidate
                    >
                      <FormField
                        control={form.control}
                        name="name"
                        render={({ field }) => (
                          <FormItem className="gap-2">
                            <FormLabel className="text-sm font-semibold text-slate-800">
                              Full name
                            </FormLabel>
                            <div className="relative">
                              <User className="pointer-events-none absolute left-4 top-1/2 z-10 size-5 -translate-y-1/2 text-slate-400" />
                              <FormControl>
                                <Input
                                  type="text"
                                  autoComplete="name"
                                  placeholder="Your full name"
                                  className={inputClassName}
                                  {...field}
                                />
                              </FormControl>
                            </div>
                            <FormMessage className="text-xs" />
                          </FormItem>
                        )}
                      />

                      <FormField
                        control={form.control}
                        name="email"
                        render={({ field }) => (
                          <FormItem className="gap-2">
                            <FormLabel className="text-sm font-semibold text-slate-800">
                              Email address
                            </FormLabel>
                            <div className="relative">
                              <Mail className="pointer-events-none absolute left-4 top-1/2 z-10 size-5 -translate-y-1/2 text-slate-400" />
                              <FormControl>
                                <Input
                                  type="email"
                                  autoComplete="email"
                                  placeholder="you@example.com"
                                  className={inputClassName}
                                  {...field}
                                />
                              </FormControl>
                            </div>
                            <FormMessage className="text-xs" />
                          </FormItem>
                        )}
                      />

                      <FormField
                        control={form.control}
                        name="phone"
                        render={({ field }) => (
                          <FormItem className="gap-2">
                            <FormLabel className="text-sm font-semibold text-slate-800">
                              Phone number
                            </FormLabel>
                            <div className="relative">
                              <Phone className="pointer-events-none absolute left-4 top-1/2 z-10 size-5 -translate-y-1/2 text-slate-400" />
                              <FormControl>
                                <Input
                                  type="tel"
                                  autoComplete="tel"
                                  placeholder="+8801XXXXXXXXX"
                                  className={inputClassName}
                                  {...field}
                                />
                              </FormControl>
                            </div>
                            <FormMessage className="text-xs" />
                          </FormItem>
                        )}
                      />

                      <div className="grid gap-4 sm:grid-cols-2">
                        <FormField
                          control={form.control}
                          name="password"
                          render={({ field }) => (
                            <FormItem className="gap-2">
                              <FormLabel className="text-sm font-semibold text-slate-800">
                                Password
                              </FormLabel>
                              <FormControl>
                                <PasswordInput
                                  autoComplete="new-password"
                                  placeholder="••••••••"
                                  className={passwordClassName}
                                  {...field}
                                />
                              </FormControl>
                              <FormMessage className="text-xs" />
                            </FormItem>
                          )}
                        />

                        <FormField
                          control={form.control}
                          name="confirmPassword"
                          render={({ field }) => (
                            <FormItem className="gap-2">
                              <FormLabel className="text-sm font-semibold text-slate-800">
                                Confirm password
                              </FormLabel>
                              <FormControl>
                                <PasswordInput
                                  autoComplete="new-password"
                                  placeholder="••••••••"
                                  className={passwordClassName}
                                  {...field}
                                />
                              </FormControl>
                              <FormMessage className="text-xs" />
                            </FormItem>
                          )}
                        />
                      </div>

                      <Button
                        type="submit"
                        disabled={isLoading}
                        className="h-13 w-full rounded-xl bg-sky-600 text-base font-bold text-white shadow-[0_12px_25px_-10px_rgba(2,132,199,0.85)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-sky-700 hover:shadow-[0_16px_30px_-12px_rgba(2,132,199,0.9)] focus-visible:ring-sky-600/40 active:translate-y-0"
                      >
                        {isLoading ? (
                          <>
                            <LoaderCircle className="size-5 animate-spin" />
                            Creating account...
                          </>
                        ) : (
                          <>
                            Create account
                            <ArrowRight className="size-5" />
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
                    Already have an account?{" "}
                    <Link
                      to="/login"
                      className="rounded font-semibold text-sky-700 outline-none transition-colors hover:text-sky-800 hover:underline focus-visible:ring-2 focus-visible:ring-sky-600 focus-visible:ring-offset-2"
                    >
                      Sign in
                    </Link>
                  </p>
                </CardFooter>
              </Card>
            </div>
          </div>
        </section>

        {/* Learning story panel */}
        <aside className="hidden min-h-svh items-center justify-center px-8 py-10 lg:flex xl:px-14">
          <div className="flex w-full max-w-[760px] flex-col items-center justify-center text-center">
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
            <img
              src={loginImage}
              alt="A study lamp illuminating books, a graduation cap, and a green plant"
              className="mt-6 max-h-[52vh] w-full max-w-[720px] object-contain"
            />
          </div>
        </aside>
      </div>
    </main>
  )
}
