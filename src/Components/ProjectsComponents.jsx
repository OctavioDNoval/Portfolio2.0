import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ProjectCard } from "./UI/ProjectCard";
import { ProjectModal } from "./UI/ProjectModal";

export const ProjectsComponents = () => {
	const [selected, setSelected] = useState(null);
	const projects = [
		{
			id: 2,
			title: "Top Deck Importados: landing con carrito dinámico",
			techStack: ["HTML", "CSS", "JavaScript", "Netlify"],
			image: "/images/Projects/top-deck.webp",
			gitUrl: "https://github.com/OctavioDNoval/TopDeck",
			liveUrl: "https://topdeckimportados.netlify.app/",
			desc: "Una landing para un emprendimiento de venta de cartas de Pokémon, con JS que le da dinamismo, pero no maneja pagos. Desarrollo de frontend con HTML5, CSS3 y JS ES6+, carrito de compras con persistencia en localStorage y diseño responsive mobile first. Proyecto freelance.",
		},
		{
			id: 3,
			title: "Landing page corporativa con dominio personalizado",
			techStack: ["HTML", "CSS", "JavaScript", "Hostinger"],
			image: "/images/Projects/rocasur.webp",
			gitUrl: "https://github.com/OctavioDNoval/RocaSurLandingPageV2",
			liveUrl: "https://rocasur1.com.ar/mangueras-pozo/index.html",
			desc: "Landing page para la empresa Roca Sur, para la venta de mangueras Oro Flex. Diseño UI/UX enfocado en conversión, optimización SEO on-page, integración con Google Analytics, despliegue en hosting profesional con dominio personalizado y colaboración con el equipo de marketing del cliente.",
		},
		{
			id: 4,
			title: "Aplicación móvil e-commerce con backend en Firebase",
			techStack: ["React Native", "RTK Query", "Firebase", "Redux", "SQLite"],
			image: "/images/Projects/coderhouse.webp",
			gitUrl: "https://github.com/OctavioDNoval/EntregaFinalCoderHouse",
			liveUrl: "",
			desc: "Trabajo final del curso de Desarrollo de Aplicaciones en CoderHouse. Simula un e-commerce de ropa con funcionalidades básicas. Desarrollo mobile con React Native, backend serverless con Firebase (Firestore, Auth), persistencia offline con SQLite y estado global con Redux Toolkit.",
		},
		{
			id: 9,
			title: "Sistema de gestión empresarial para almacenamiento en bauleras",
			techStack: [
				"Java",
				"JWT",
				"Spring Boot",
				"MapStruct",
				"Email",
				"Hibernate",
				"MySQL",
				"React",
			],
			image: "/images/Projects/m3almacenamiento.webp",
			gitUrl: "https://github.com/OctavioDNoval/M3Almacenamiento-api",
			liveUrl: "",
			desc: "Proyecto profesional, solución integral. Sistema de automatización de deudas, asignación de clientes a productos, notificaciones automáticas por mail y dashboard analítico en tiempo real, entre otras funcionalidades. Backend: Spring Boot 3 + Spring Security + JWT. ORM: MapStruct + JPA/Hibernate. Base de datos: MySQL con transacciones ACID. Frontend: React 18 con arquitectura modular. Impacto en el negocio: reducción de la morosidad del 40% mediante recordatorios automáticos y tiempo de gestión administrativa reducido en un 60%.",
		},
		{
			id: 10,
			title: "Zentro: llevá tus finanzas",
			techStack: ["React.js", "Tailwind", "Dexie.js"],
			image: "/images/Projects/zentro.webp",
			gitUrl: "https://github.com/OctavioDNoval/Zentro",
			liveUrl: "https://zentro-pay.vercel.app/",
			desc: "PWA para gestión de finanzas personales. Permite registrar ingresos fijos y variables, controlar gastos diarios y recurrentes, categorizar transacciones, visualizar dashboards con resúmenes mensuales, y administrar ahorros con múltiples monedas. Funciona offline, se instala como app en el celular, y maneja ciclos mensuales automáticos.",
		},
	];

	return (
		<section id="projects" className="section">
			<motion.div
				className="section-title-container"
				initial={{ opacity: 0, y: 30 }}
				whileInView={{ opacity: 1, y: 0 }}
				viewport={{ once: true, margin: "-60px" }}
				transition={{ duration: 0.6, ease: "easeOut" }}
			>
				<h2 className="section-title">Proyectos Destacados</h2>
			</motion.div>
			<div className="projects-cards-container">
				{projects.map((p, i) => (
					<ProjectCard
						key={p.id}
						id={p.id}
						index={i}
						title={p.title}
						image={p.image}
						techStack={p.techStack}
						onOpen={() => setSelected(p)}
					/>
				))}
			</div>
			<AnimatePresence>
				{selected && (
					<ProjectModal
						key="project-modal"
						project={selected}
						onClose={() => setSelected(null)}
					/>
				)}
			</AnimatePresence>
		</section>
	);
};
