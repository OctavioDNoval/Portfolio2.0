export const AnimatedBackground = () => {
	return (
		<div className="animated-background" aria-hidden="true">
			<div
				className="bg-blob"
				style={{
					top: "-12%",
					left: "-8%",
					width: "45vw",
					height: "45vw",
					background: "var(--bg-accent-1)",
				}}
			/>
			<div
				className="bg-blob"
				style={{
					top: "30%",
					right: "-12%",
					width: "40vw",
					height: "40vw",
					background: "var(--bg-accent-2)",
				}}
			/>
			<div
				className="bg-blob"
				style={{
					bottom: "-15%",
					left: "25%",
					width: "50vw",
					height: "50vw",
					background: "var(--bg-accent-3)",
				}}
			/>
			<div className="bg-grid" />
			<div className="bg-noise" />
		</div>
	);
};
