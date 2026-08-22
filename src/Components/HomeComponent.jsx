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
						Estudiante de la T.U.P. (Tecnicatura Universitaria en Programación)
						en la U.T.N. Desarrollo proyectos con tecnologías como C, Java, SQL,
						HTML, CSS, JavaScript y React.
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
