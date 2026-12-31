import { useEffect, useState } from "react";
import { motion } from "framer-motion";

const NAV_ITEMS = [
	{ id: "inicio", label: "Inicio" },
	{ id: "projects", label: "Proyectos" },
	{ id: "skills", label: "Habilidades" },
	{ id: "contact", label: "Contacto" },
];

export const NavBar =({ isOpen, onClose }) => {
	const [activeSection, setActiveSection] = useState("inicio");

	useEffect(() => {
		const sections = document.querySelectorAll(".section");

		const observer = new IntersectionObserver(
			(entries) => {
				entries.forEach((entry) => {
					if (entry.isIntersecting) {
						setActiveSection(entry.target.id);
					}
				});
			},
			{
				threshold: 0.4,
			}
		);

		sections.forEach((sec) => observer.observe(sec));

		return () => observer.disconnect();
	}, []);

	const handleScroll = (e, id) => {
		e.preventDefault();
		if (id === "inicio") {
			window.scrollTo({ top: 0, behavior: "smooth" });
		} else {
			document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
		}
		onClose?.();
	};

	return (
		<nav className={`navBar ${isOpen ? "open" : ""}`}>
			<ul className="navBar-list">
				{NAV_ITEMS.map(({ id, label }) => {
					const isActive = activeSection === id;
					return (
						<li key={id}>
							<a
								href={`#${id}`}
								className={`navBar-list_item ${isActive ? "active" : ""}`}
								aria-current={isActive ? "true" : undefined}
								onClick={(e) => handleScroll(e, id)}
							>
								{isActive && (
									<motion.span className="nav-pill" layoutId="nav-pill" />
								)}
								{label}
							</a>
						</li>
					);
				})}
			</ul>
		</nav>
	);
};
