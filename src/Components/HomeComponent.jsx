import { motion } from "framer-motion";
import { Mail, Download } from "lucide-react";
import { SocialPlate } from "./UI/SocialPlate";

export const HomeComponent = ({ name, lastname }) => {
	return (
		<section id="inicio" className="section home">
			<div className="home-inner">
				<motion.div
					className="home-text"
					initial={{ opacity: 0, y: 30 }}
					animate={{ opacity: 1, y: 0 }}
					transition={{ duration: 0.7, ease: "easeOut" }}
				>
					<span className="home-greeting">Hola, soy</span>
					<h1 className="home-name">
						{name} {lastname}
					</h1>
					<h2 className="home-role">Desarrollador Full Stack</h2>
					<p className="home-bio">
						Técnico Universitario en Programación (UTN Mar del Plata) y
						desarrollador full stack, especializado en Java, Spring Boot y React.
						Actualmente trabajo en un proyecto de visión artificial, desarrollando
						servicios de detección de objetos en video. También tengo conocimientos
						de infraestructura y DevOps, con Docker y Kubernetes para contenerizar,
						desplegar y orquestar aplicaciones. Completan mi stack SQL, JavaScript,
						HTML, CSS y C.
					</p>
					<p className="home-caption">
						Destaco el trabajo en equipo... excepto por este :)
					</p>
					<div className="home-actions">
						<a href="#contact" className="hero-btn hero-btn-primary">
							<Mail size={20} />
							Contactar ahora
						</a>
						<a
							href="/files/Octavio_Noval_CV_English.pdf"
							download
							className="hero-btn hero-btn-ghost"
						>
							<Download size={20} />
							Descargar CV
						</a>
					</div>
					<SocialPlate />
				</motion.div>
				<motion.div
					className="home-photo"
					initial={{ opacity: 0, scale: 0.85 }}
					animate={{ opacity: 1, scale: 1 }}
					transition={{ duration: 0.8, delay: 0.1, ease: "easeOut" }}
				>
					<div className="photo-ring" />
					<div className="photo-wrap">
						<img
							src="/images/profile-pic.webp"
							alt={`${name} ${lastname}`}
						/>
					</div>
				</motion.div>
			</div>
		</section>
	);
};
