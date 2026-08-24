import { Link } from "@tanstack/react-router";

export const DesktopNavbar = () => {

	return (
		<nav className="hidden flex-col gap-6 text-lg font-medium md:flex md:flex-row md:items-center md:gap-5 md:text-sm lg:gap-6">
			<Link
				to="/"
				className="flex items-center w-10 gap-2 text-lg font-semibold md:text-base"
			>
				<img
					loading="eager"
					src="/images/sf-logo.svg"
					alt="sf-logo"
					className="aspect-square w-full object-contain rounded-md"
					height={24}
					width={24}
				/>
				<span className="sr-only">SF</span>
			</Link>
			
		</nav>
	);
};
