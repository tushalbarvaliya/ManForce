import { zodResolver } from "@hookform/resolvers/zod";
import { Link, useNavigate } from "@tanstack/react-router";
import {
	Building2,
	Mail,
	MessageSquareMore,
	MoveLeft,
	Send,
	ShieldCheck,
	ShieldPlus,
	Smartphone,
} from "lucide-react";
import { type JSX, useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import z from "zod";

import { Button } from "@/components/ui/button";
import {
	Card,
	CardContent,
	CardHeader,
} from "@/components/ui/card";
import {
	Form,
	FormControl,
	FormField,
	FormItem,
	FormLabel,
	FormMessage,
} from "@/components/ui/form";
import {
	InputOTP,
	InputOTPGroup,
	InputOTPSlot,
} from "@/components/ui/input-otp";
import { useAppSelector } from "@/store/store";
import { API_STATUS } from "@/types/api.status.types";

interface itemType {
	icon: JSX.Element;
	title: string;
	describe: string;
}

const itemList: itemType[] = [
	{
		icon: <MessageSquareMore size={14} />,
		title: "SMS text message",
		describe: "Send a code to your phone number via SMS",
	},
	{
		icon: <Mail size={14} />,
		title: "Email",
		describe: "Send a code to your email address",
	},
];

export const otpSchema = z.object({
	otp: z
		.string()
		.trim()
		.length(6, "OTP must be 6 digits")
		.regex(/^\d+$/, "OTP must contain only numbers"),
});

export function MFAPage() {
	const { authApiStatus } = useAppSelector((state) => state.auth);
	const navigate = useNavigate();
	const [formSubmitted, setFormSubmitted] = useState(false);
	const [indexes, SetIndexes] = useState<number>(0);

	useEffect(() => {
		if (authApiStatus === API_STATUS.SUCCESS) {
			navigate({ to: "/" });
		}
	}, [authApiStatus, navigate]);

	const form = useForm({
		resolver: zodResolver(otpSchema),
		defaultValues: {
			otp: "",
		},
	});

	const onSubmit = (values: z.infer<typeof otpSchema>) => {
		console.log(values);
		navigate({ to: "/" });
	};

	return (
		<div className="h-full flex justify-center items-center flex-col">
			<div className="flex gap-4 items-center mb-4">
				<Building2 />
				<h1 className="text-xl font-bold">ManforceWLL</h1>
			</div>
			{!formSubmitted && (
				<Card className="max-w-sm w-full shadow-[0_35px_60px_-15px_rgba(0,0,0,0.3)]">
					<CardHeader className="flex justify-center items-center">
						<div className="border-2 rounded-full p-4 bg-gray-200">
							<ShieldPlus />
						</div>
					</CardHeader>
					<CardContent className="flex items-center flex-col gap-2">
						<h1 className="font-semibold">Two-factor verification</h1>
						<p className="text-xs text-center">
							Your account is protected. Choose how you'd like to verify it's
							you
						</p>
						{itemList.map((item, index) => (
							<div
								key={item.title}
								className={`flex border-2 w-full items-center h-12 mt-2 px-2 hover:bg-gray-200 rounded-md gap-3 ${index === indexes ? "bg-gray-200 border-gray-400" : ""}`}
								onClick={() => SetIndexes(index)}
							>
								<div>{item.icon}</div>
								<div>
									<p className="text-black text-sm">{item.title}</p>
									<p className="text-[10px] text-black ">{item.describe}</p>
								</div>
							</div>
						))}
						<Button
							className="w-full mt-2 hover:opacity-70"
							onClick={() => setFormSubmitted(true)}
						>
							<Send />
							Send code
						</Button>
					</CardContent>
					<Link
						to="/login"
						className="flex space-x-2 items-center ml-4 hover:opacity-50 text-xs w-full justify-center"
					>
						<MoveLeft size={14} />
						<p>Cancle and Signout</p>
					</Link>
				</Card>
			)}
			{formSubmitted && (
				<Card className="max-w-sm w-full shadow-[0_35px_60px_-15px_rgba(0,0,0,0.3)]">
					<CardHeader className="flex justify-center items-center">
						<div className="border-2 rounded-full p-4 bg-gray-200">
							<Smartphone />
						</div>
					</CardHeader>
					<CardContent className="flex items-center flex-col gap-2">
						<h1 className="font-semibold">Enter verification code</h1>
						<p className="text-xs text-center">
							Enter the 6-digit code sent to +974 •••• 4471.
						</p>
						<Form {...form}>
							<form
								onSubmit={form.handleSubmit(onSubmit)}
								className="w-full space-y-4"
							>
								<FormField
									control={form.control}
									name="otp"
									render={({ field }) => (
										<FormItem className="flex flex-col items-center">
											<FormLabel>Verification Code</FormLabel>

											<FormControl>
												<InputOTP
													maxLength={6}
													value={field.value}
													onChange={field.onChange}
												>
													<InputOTPGroup className="gap-2">
														<InputOTPSlot
															index={0}
															className="h-12 w-12 rounded-lg border text-lg font-semibold"
														/>
														<InputOTPSlot
															index={1}
															className="h-12 w-12 rounded-lg border text-lg font-semibold"
														/>
														<InputOTPSlot
															index={2}
															className="h-12 w-12 rounded-lg border text-lg font-semibold"
														/>
														<InputOTPSlot
															index={3}
															className="h-12 w-12 rounded-lg border text-lg font-semibold"
														/>
														<InputOTPSlot
															index={4}
															className="h-12 w-12 rounded-lg border text-lg font-semibold"
														/>
														<InputOTPSlot
															index={5}
															className="h-12 w-12 rounded-lg border text-lg font-semibold"
														/>
													</InputOTPGroup>
												</InputOTP>
											</FormControl>

											<FormMessage />
										</FormItem>
									)}
								/>

								<Button type="submit" className="w-full">
									<ShieldCheck className="mr-2 h-4 w-4" />
									Verify and sign in
								</Button>
							</form>
						</Form>
					</CardContent>
					<Link
						to="/login"
						className="flex space-x-2 items-center ml-4 hover:opacity-50 text-xs w-full justify-center"
					>
						<MoveLeft size={14} />
						<p>Cancle and Signout</p>
					</Link>
				</Card>
			)}
		</div>
	);
}
