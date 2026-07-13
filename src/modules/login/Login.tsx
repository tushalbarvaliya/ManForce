import { zodResolver } from "@hookform/resolvers/zod";
import { Link, useNavigate } from "@tanstack/react-router";
import { Building2, LogIn } from "lucide-react";
import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";

import { Button } from "@/components/ui/button";
import {
	Card,
	CardContent,
	CardDescription,
	CardHeader,
	CardTitle,
} from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import {
	Form,
	FormControl,
	FormField,
	FormItem,
	FormLabel,
	FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Separator } from "@/components/ui/separator";
import { useAppDispatch, useAppSelector } from "@/store/store";
import { API_STATUS } from "@/types/api.status.types";

import { setAuthApiStatus } from "./store/auth-slice";
import { signIn } from "./store/thunks/signin.thunk";

const loginFormSchema = z.object({
	email: z.email().min(1, { message: "Please enter a valid email." }),
	password: z.string().min(1, { message: "Please enter a valid password." }),
	subscribe: z.boolean().optional(),
});

type LoginFormValues = z.infer<typeof loginFormSchema>;

export function Login() {
	const { authApiStatus } = useAppSelector((state) => state.auth);
	const navigate = useNavigate();
	const dispatch = useAppDispatch();

	const form = useForm<LoginFormValues>({
		resolver: zodResolver(loginFormSchema),
		mode: "onChange",
	});

	const onSubmit = async (data: LoginFormValues) =>
		dispatch(
			signIn({
				body: {
					email: data.email,
					password: data.password,
				},
			}),
		);

	useEffect(() => {
		if (authApiStatus === API_STATUS.SUCCESS) {
			dispatch(setAuthApiStatus(API_STATUS.IDLE));
			navigate({ to: "/mfa" });
		}
	}, [authApiStatus, navigate, dispatch]);

	return (
		<div className="h-full flex justify-center items-center flex-col">
			<div className="flex gap-4 items-center mb-4">
				<Building2 />
				<h1 className="text-xl font-bold">ManforceWLL</h1>
			</div>
			<Card className="max-w-sm w-full shadow-[0_35px_60px_-15px_rgba(0,0,0,0.3)]">
				<CardHeader>
					<CardTitle className="text-2xl">Welcome back</CardTitle>
					<CardDescription>
						Sign in to the ERP HRMS platform to continue.
					</CardDescription>
				</CardHeader>
				<CardContent>
					<Form {...form}>
						<form onSubmit={form.handleSubmit(onSubmit)}>
							<div className="grid gap-4">
								<FormField
									control={form.control}
									name="email"
									render={({ field }) => (
										<FormItem>
											<FormLabel>Working Email</FormLabel>
											<FormControl>
												<Input
													id="email"
													type="email"
													placeholder="m@example.com"
													{...field}
												/>
											</FormControl>
											<FormMessage />
										</FormItem>
									)}
								/>
								<FormField
									control={form.control}
									name="password"
									render={({ field }) => (
										<FormItem>
											<FormLabel>Password</FormLabel>
											<FormControl>
												<Input id="password" type="password" {...field} />
											</FormControl>
											<FormMessage />
										</FormItem>
									)}
								/>
								<FormField
									control={form.control}
									name="subscribe"
									render={({ field }) => (
										<FormItem className="flex items-center  justify-between">
											<div className="flex items-center space-x-1">
												<FormControl>
													<Checkbox
														checked={field.value}
														onCheckedChange={field.onChange}
													/>
												</FormControl>

												<FormLabel className="text-xs">
													Keep me signed in
												</FormLabel>
												<FormMessage />
											</div>
											<Link to="/forgot-password" className="text-xs underline">
												Forgot password?
											</Link>
										</FormItem>
									)}
								/>
								<Button
									disabled={authApiStatus === API_STATUS.LOADING}
									type="submit"
									className="w-full"
								>
									<LogIn />
									Sign in
								</Button>
								<div className="flex items-center gap-4">
									<Separator className="flex-1" />
									<span className="text-sm text-muted-foreground whitespace-nowrap">
										OR
									</span>
									<Separator className="flex-1" />
								</div>
								<Button variant="outline" className="w-full">
									Login with Google
								</Button>
							</div>
						</form>
					</Form>
					<div className="mt-4 text-center text-sm">
						Don&apos;t have an account?{" "}
						<Link to="/signup" className="underline">
							Sign up
						</Link>
					</div>
				</CardContent>
			</Card>
		</div>
	);
}
