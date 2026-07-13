import { Link, useNavigate } from "@tanstack/react-router";
import { Building2 } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
	Card,
	CardContent,
	CardDescription,
	CardHeader,
	CardTitle,
} from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
	Select,
	SelectContent,
	SelectItem,
	SelectTrigger,
	SelectValue,
} from "@/components/ui/select";

export const description =
	"A sign up form with first name, last name, email and password inside a card. There's an option to sign up with GitHub and a link to login if you already have an account";

export function SignUp() {
	const navigate = useNavigate();
	return (
		<div className="h-full flex justify-center items-center flex-col">
			<div className="flex gap-4 items-center mb-4">
				<Building2 />
				<h1 className="text-xl font-bold">ManforceWLL</h1>
			</div>
			<Card className="max-w-md w-full shadow-[0_35px_60px_-15px_rgba(0,0,0,0.3)]">
				<CardHeader>
					<CardTitle className="text-xl">Create your account</CardTitle>
					<CardDescription className="text-xs">
						Request access to the ERP HRMS platform. New accounts require approval from an administrator.
					</CardDescription>
				</CardHeader>
				<CardContent>
					<div className="grid gap-4">
						<div className="grid grid-cols-2 gap-4">
							<div className="grid gap-2">
								<Label htmlFor="first-name">First name</Label>
								<Input id="first-name" placeholder="Max" required />
							</div>
							<div className="grid gap-2">
								<Label htmlFor="last-name">Last name</Label>
								<Input id="last-name" placeholder="Robinson" required />
							</div>
						</div>
						<div className="grid gap-2">
							<Label htmlFor="email">Working Email</Label>
							<Input
								id="email"
								type="email"
								placeholder="m@example.com"
								required
							/>
						</div>
						<div className="grid gap-2">
							<Select>
								<SelectTrigger className="w-full">
									<SelectValue placeholder="Select a Company" />
								</SelectTrigger>

								<SelectContent>
									<SelectItem value="#">ManForce</SelectItem>
									<SelectItem value="#">EF</SelectItem>
									<SelectItem value="#">CF</SelectItem>
								</SelectContent>
							</Select>
						</div>
						<div className="grid gap-2">
							<Label htmlFor="password">Password</Label>
							<Input id="password" type="password" placeholder="enter your password"/>
						</div>
						<div className="grid gap-2">
							<Label htmlFor="password">Confirm Password</Label>
							<Input id="password" type="password" placeholder="re-enter your password"/>
						</div>
						<div className="flex space-x-1">
							<Checkbox/>
							<Label htmlFor="terms" className="ml-2 text-xs">I agree to the Terms and Privacy Policy</Label>
						</div>
						<Button
							type="submit"
							className="w-full"
							onClick={() => navigate({ to: "/" })}
						>
							Create an account
						</Button>
						<Button variant="outline" className="w-full">
							Sign up with GitHub
						</Button>
					</div>
					<div className="mt-4 text-center text-sm">
						Already have an account?{" "}
						<Link to="/login" className="underline">
							Login
						</Link>
					</div>
				</CardContent>
			</Card>
		</div>
	);
}
