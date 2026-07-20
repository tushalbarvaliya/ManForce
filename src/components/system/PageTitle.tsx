type PageTitleProps = {
	subTitle: string;
	MainTitle: string;
};

const PageTitle = (item:PageTitleProps) => {
	return (
		<div>
			<p className="text-xs font-medium tracking-widest text-muted-foreground uppercase">
				{item.subTitle}
			</p>
			<h1 className="mt-1 text-2xl font-semibold tracking-tight text-foreground">
				{item.MainTitle}
			</h1>
		</div>
	);
};

export default PageTitle;
