import { motion } from "framer-motion";
import { Mail, Download } from "lucide-react";
import { SocialPlate } from "./UI/SocialPlate";

export const HomeComponent = ({ name, lastname }) => {
	return (
		<section id="inicio" className="section">
			<div className="home-container">
				<motion.div
					className="home-img-container"
					initial={{ opacity: 0, scale: 0.85 }}
					animate={{ opacity: 1, scale: 1 }}
					transition={{ duration: 0.8, ease: "easeOut" }}
				>
					<div className="img-container">
						<img src="/images/profile-pic.webp" alt="Profile Pic" />
					</div>
				</motion.div>
				<motion.div
					className="home-info-container"
					initial={{ opacity: 0, y: 30 }}
					animate={{ opacity: 1, y: 0 }}
					transition={{ duration: 0.8, delay: 0.15, ease: "easeOut" }}
				>
					<h1 className="home-info-name">
						{name.concat(" ").concat(lastname)}
					</h1>
					<h2 className="name-info">Desarrollador Full Stack</h2>
					<p className="desc">
						Soy estudiante de la T.U.P. (Tecnicatura Universitaria en
						Programación) en la U.T.N. (Universidad Tecnológica Nacional). Me
						desempeño en proyectos con el uso de tecnologías como C, Java, SQL,
						HTML, CSS y JavaScript.
						<br />
						<span>
							Destaco el trabajo en equipo en todos los proyectos realizados.
						</span>
					</p>
					<p className="extra-text">excepto por este :)</p>
					<div className="home-info-buttons">
						<a href="#contact" className="info-btn contact-btn">
							<Mail size={32} />
							<p className="info-btn-text">Contactar Ahora</p>
						</a>
						<a
							href="/files/Octavio_Noval_CV_English.pdf"
							download
							className="info-btn cv-btn"
						>
							<Download size={32} />
							<p className="info-btn-text">Descargar CV</p>
						</a>
					</div>
					<SocialPlate />
				</motion.div>
			</div>
		</section>
	);
};
