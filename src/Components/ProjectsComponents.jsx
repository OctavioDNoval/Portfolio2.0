import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ProjectCard } from "./UI/ProjectCard";
import { ProjectModal } from "./UI/ProjectModal";

export const ProjectsComponents = () => {
	const [selected, setSelected] = useState(null);
	const projects = [
		{
			id: 2,
			title: "Top Deck Importados Landing con Carrito dinamico",
			techStack: ["HTML", "CSS", "JavaScript", "Netlify"],
			image: "/images/Projects/top-deck.webp",
			gitUrl: "https://github.com/OctavioDNoval/TopDeck",
			liveUrl: "https://topdeckimportados.netlify.app/",
			desc: "Una landing para el emprendimiento de ventas de cartas de pokemon, con JS que da dinamismo, pero no maneja pagos. Desarrollo de frontend con HTML5, CSS3 y JS ES6+, carrito de compras con persistenica en localStorage, diseño responsive en mobile first. Proyecto Freelance",
		},
		{
			id: 3,
			title: "Landing page corporativa conm Dominio personalizado",
			techStack: ["HTML", "CSS", "JavaScript", "Hostinger"],
			image: "/images/Projects/rocasur.webp",
			gitUrl: "https://github.com/OctavioDNoval/RocaSurLandingPageV2",
			liveUrl: "https://rocasur1.com.ar/mangueras-pozo/index.html",
			desc: "Landing page para la empresa de Roca Sur en la venta de mangueras Oro Flex, diseño UI/UX enfocado en conversion, Optimizacion SEO on-page, integracion con Google Analitycs, desplieuge de Hosting profesional con dominio personalizado, colaboracion con equipo de marketing de cliente",
		},
		{
			id: 4,
			title: "Aplicacion Movil E-comerce con Backend Firebase",
			techStack: ["React Native", "RKT Query", "Firebase", "Redux", "SQLite"],
			image: "/images/Projects/coderhouse.webp",
			gitUrl: "https://github.com/OctavioDNoval/EntregaFinalCoderHouse",
			liveUrl: "",
			desc: "Trabajo final para el curso de Desarrollo de aplicaciones enm CoderHouse, simula un eccomerce de ropa, con funcionalidades basicas. Desarrollo mobile con React Native, Backend serverless con Fiorebase (Firestore, Auth), persistencia offline con SQLite, estado global con Redux Toolkit",
		},
		{
			id: 9,
			title: "Sistema de Gestion Empresarial para Almacenamiento en Bauleras",
			techStack: [
				"Java",
				"JWT",
				"Spring Boot",
				"MapStruct",
				"Email",
				"Hibernate",
				"MySQL",
			],
			image: "/images/Projects/m3almacenamiento.webp",
			gitUrl: "https://github.com/OctavioDNoval/M3Almacenamiento-api",
			liveUrl: "",
			desc: "Proyecto profesional - Solucion integral || Sistema de automatizacion de deudas, asignacion de clientes a productos, Notidicacion automaticas por mail, Dashboard analitico en tiempo real, etc. Backend: Spring Boot 3 + Spring Security + JWT, ORM: MapStruct + JPA/Hibernate, Base de datos: MySQL con transacciones ACID, Frontend: React 18 con arquitectura modular. Impactos de negocio: Reduccion de morosidad del 40% mediante recordatorios automaticos, Tiempo de gestion administrativo reducido en 60%",
		},
		{
			id: 10,
			title: "Zentro, lleva tus finanzas",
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
