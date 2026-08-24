import { Outlet } from "@tanstack/react-router";
import { ErrorBoundary } from "react-error-boundary";
import { Toaster } from "sonner";

import { ErrorFallback } from "@/components/system/error-boundry/error-fallback";
import SiderBar from "@/components/system/navbar/desktop-sidebar";
import { NavBar } from "@/components/system/navbar/NavBar";
import { AuthGuard } from "@/guards/auth-guard";
import { NavbarGuard } from "@/guards/navbar-guard";
import { ThemeProvider } from "@/providers/theme-provider";

export const Root = () => (
	<ErrorBoundary FallbackComponent={ErrorFallback}>
		<div className="h-screen flex flex-col">
			<ThemeProvider defaultTheme="light" storageKey="my-ui-theme">
				<AuthGuard>
					<Toaster />
					<div className="flex h-screen">
						<NavbarGuard>
							<aside className="hidden w-64 shrink-0 border-r md:block">
								<SiderBar />
							</aside>
						</NavbarGuard>
						<main className="flex min-w-0 flex-1 flex-col">
							<NavbarGuard>
								<NavBar />
							</NavbarGuard>

							<div className="flex-1 overflow-auto p-4 md:p-6">
								<Outlet />
							</div>
						</main>
					</div>
				</AuthGuard>
			</ThemeProvider>
		</div>
	</ErrorBoundary>
);
