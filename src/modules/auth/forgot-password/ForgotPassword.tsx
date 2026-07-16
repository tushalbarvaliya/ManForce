import { zodResolver } from "@hookform/resolvers/zod";
import { Link, useNavigate } from "@tanstack/react-router";
import { Mail, MailCheck, MoveLeft, RotateCcw } from "lucide-react";
import { useEffect, useState } from "react";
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
import {
	Form,
	FormControl,
	FormField,
	FormItem,
	FormLabel,
	FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { useAppSelector } from "@/store/store";
import { API_STATUS } from "@/types/api.status.types";

const loginFormSchema = z.object({
	email: z.email().min(1, { message: "Please enter a valid email." }),
});

type LoginFormValues = z.infer<typeof loginFormSchema>;

export function ForgotPassword() {
	const { authApiStatus } = useAppSelector((state) => state.auth);
	const navigate = useNavigate();
	const [formSubmitted, setFormSubmitted] = useState(false);

	const form = useForm<LoginFormValues>({
		resolver: zodResolver(loginFormSchema),
		mode: "onChange",
	});

	const onSubmit = async (_: LoginFormValues) => {};

	useEffect(() => {
		if (authApiStatus === API_STATUS.SUCCESS) {
			navigate({ to: "/" });
		}
	}, [authApiStatus, navigate]);

	return (
		<div className="h-full flex justify-center items-center flex-col">
			<div className="px-4 my-4">
				<img src="mflogo2.png" className="w-40"/>
			</div>
			{!formSubmitted && (
				<Card className="max-w-sm w-full shadow-[0_35px_60px_-15px_rgba(0,0,0,0.3)]">
					<Link
						to="/login"
						className="flex space-x-2 items-center ml-4 hover:opacity-50 text-xs"
					>
						<MoveLeft size={14} />
						<p>Back to signin</p>
					</Link>
					<CardHeader>
						<CardTitle className="text-2xl">Reset Your Password</CardTitle>
						<CardDescription className="text-xs">
							Enter the work email associated with your account and we'll send a
							reset link.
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

									<Button
										disabled={authApiStatus === API_STATUS.LOADING}
										// type="submit"
										className="w-full"
										onClick={() => setFormSubmitted(true)}
									>
										<Mail />
										Send Reset Link
									</Button>
								</div>
							</form>
						</Form>
					</CardContent>
				</Card>
			)}
			{formSubmitted && (
				<Card className="max-w-sm w-full shadow-[0_35px_60px_-15px_rgba(0,0,0,0.3)]">
					<CardHeader className="flex justify-center items-center">
						<div className="border-2 rounded-full p-4 bg-gray-200">
							<MailCheck />
						</div>
					</CardHeader>
					<CardContent className="flex items-center flex-col gap-2">
						<h1 className="font-semibold">Check your Inbox</h1>
						<p className="text-xs text-center">
							We've sent a password reset link to {form.getValues("email")} The
							link expires in 30 minutes.
						</p>
						<Button
							variant={"secondary"}
							className="w-full my-4 hover:opacity-70"
						>
							<RotateCcw />
							Resend Email
						</Button>
						<p className="text-xs">
							Wrong email?
							<Link
								to="/forgot-password"
								className="underline text-black"
								onClick={() => setFormSubmitted(false)}
							>
								Try again
							</Link>
						</p>
					</CardContent>
				</Card>
			)}
		</div>
	);
}
