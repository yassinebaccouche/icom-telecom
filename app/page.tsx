'use client'

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Website from "./components/website/WebsitePage";
import "./hero.css";


const chapters = [
	{
		name: "Un bonjour",
		label: "CHAQUE CONNEXION COMMENCE PAR UNE RENCONTRE",
		lines: ["Tout commence par", "un bonjour."],
		description:
			"Une voix familière. Une idée partagée.\nUn petit moment qui nous rapproche.",
		caption: "Un appel à la maison. Un monde plus proche.",
		image: "/images/a-call-home.png",
		position: "65% center",
	},
	{
		name: "La connexion",
		label: "DERRIÈRE CHAQUE MOMENT",
		lines: ["Vous entendez une voix.", "Nous voyons une connexion."],
		description:
			"Par la fibre, dans les airs, jusqu’à votre quotidien.\nUn réseau qui travaille sans bruit, pour ne plus vous faire attendre.",
		caption: "Une technologie invisible. Une raison profondément humaine.",
		image: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=1800&q=88",
		position: "58% center",
	},
	{
		name: "Plus proches",
		label: "MOINS DE DISTANCE. PLUS DE VIE.",
		lines: ["Des kilomètres.", "Comme si vous étiez là."],
		description:
			"Les bonnes nouvelles. Les grandes conversations. Les petits bonjours.\nCertaines choses sont trop importantes pour être loin.",
		caption: "Pour les personnes qui font votre monde.",
		image: "https://images.unsplash.com/photo-1529333166437-7750a6dd5a70?auto=format&fit=crop&w=1800&q=88",
		position: "58% center",
	},
	{
		name: "Nouveaux horizons",
		label: "UNE CONNEXION PEUT OUVRIR LES PORTES",
		lines: ["Une petite idée.", "Un nouveau départ."],
		description:
			"Le premier rendez-vous. La nouvelle entreprise. La prochaine étape.\nAllez plus loin avec une connexion qui avance avec vous.",
		caption: "Pour tout ce que vous construisez.",
		image: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1800&q=88",
		position: "55% center",
	},
	{
		name: "Votre monde",
		label: "D’UNE PERSONNE À UN MONDE DE POSSIBILITÉS",
		lines: ["Votre rue.", "Votre ville. Votre monde."],
		description:
			"Les foyers, les entreprises et les communautés.\nDes vies différentes. Une même conviction : nous sommes plus forts, connectés.",
		caption: "Les gens. Les lieux. Les possibilités.",
		image: "https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?auto=format&fit=crop&w=1800&q=88",
		position: "55% center",
	},
	{
		name: "Icom Telecom",
		label: "C’EST CE QUI NOUS RELIE",
		lines: ["Votre monde.", "Mieux connecté."],
		description:
			"Mobile. Fibre. Entreprises.\nQuelle que soit la prochaine étape, avançons ensemble.",
		caption: "Plus qu’un réseau. Icom Telecom.",
		image: "/images/connected-city.png",
		position: "62% center",
	},
];

function Arrow({ diagonal = false }: { diagonal?: boolean }) {
	return (
		<svg
			width="18"
			height="18"
			viewBox="0 0 24 24"
			fill="none"
			aria-hidden="true"
		>
			<path
				d={
					diagonal
						? "M5 19 19 5M5 5h14v14"
						: "M4 12h15m-6-6 6 6-6 6"
				}
				stroke="currentColor"
				strokeWidth="1.4"
			/>
		</svg>
	);
}

export default function App() {
	const [progress, setProgress] = useState(0);
	const [aboutOpen, setAboutOpen] = useState(false);
	const [sound, setSound] = useState(false);
	const audio = useRef<AudioContext | null>(null);
	const cinematic = useRef<HTMLDivElement>(null);
	const dialog = useRef<HTMLDialogElement>(null);
	const hasScrolled = useRef(false);
	const chapter = Math.min(
		chapters.length - 1,
		Math.floor(progress * chapters.length),
	);
	const local = Math.min(1, progress * chapters.length - chapter);
	const lastChapter = chapter === chapters.length - 1;
	const current = chapters[chapter];
	const reduced = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;
	const explore = () =>
		document
			.getElementById("connectivity")
			?.scrollIntoView({ behavior: reduced() ? "instant" : "smooth" });
	const goTo = (index: number) => {
		const distance =
			(cinematic.current?.offsetHeight ?? window.innerHeight) -
			window.innerHeight;
		window.scrollTo({
			top: index === 0 ? 0 : distance * ((index + 0.1) / chapters.length),
			behavior: reduced() ? "instant" : "smooth",
		});
	};

	useEffect(() => {
		let frame = 0;
		const update = () => {
			if (window.scrollY > 0) hasScrolled.current = true;
			cancelAnimationFrame(frame);
			frame = requestAnimationFrame(() =>
				setProgress(
					Math.max(
						0,
						Math.min(
							1,
							window.scrollY /
								Math.max(
									1,
									(cinematic.current?.offsetHeight ?? window.innerHeight) -
										window.innerHeight,
								),
						),
					),
				),
			);
		};
		window.addEventListener("scroll", update, { passive: true });
		window.addEventListener("resize", update);
		update();
		return () => {
			cancelAnimationFrame(frame);
			window.removeEventListener("scroll", update);
			window.removeEventListener("resize", update);
			audio.current?.close();
		};
	}, []);

	useEffect(() => {
		if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

		const interval = window.setInterval(() => {
			if (hasScrolled.current || window.scrollY > 0) return;
			setProgress((current) => {
				const currentChapter = Math.floor(current * chapters.length);
				const nextChapter = (currentChapter + 1) % chapters.length;
				return nextChapter / chapters.length;
			});
		}, 6000);

		return () => window.clearInterval(interval);
	}, []);

	useEffect(() => {
		if (aboutOpen) dialog.current?.showModal();
		else dialog.current?.close();
	}, [aboutOpen]);

	async function toggleSound() {
		if (audio.current) {
			await audio.current.close();
			audio.current = null;
			setSound(false);
			return;
		}
		const context = new AudioContext();
		await context.resume();
		const gain = context.createGain();
		gain.gain.value = 0.025;
		gain.connect(context.destination);
		[55, 82.41, 110.3].forEach((frequency) => {
			const oscillator = context.createOscillator();
			oscillator.type = "sine";
			oscillator.frequency.value = frequency;
			oscillator.connect(gain);
			oscillator.start();
		});
		audio.current = context;
		setSound(true);
	}

	const copyOpacity =
		typeof window !== "undefined" && reduced()
			? 1
			: typeof window !== "undefined"
			? Math.min(
					chapter === 0 ? 1 : local / 0.1,
					lastChapter ? 1 : (1 - local) / 0.16,
					1,
			  )
			: 1;

	return (
		<main className="experience">
			<div className="cinematic" ref={cinematic}>
				<div className={`stage story-stage story-chapter-${chapter}`}>
					<div className="story-photography" aria-hidden="true">
						{chapters.map((item, index) => {
							const opacity =
								index === chapter
									? lastChapter
										? 1
										: 1 - local
									: index === chapter + 1
										? local
										: 0;
							return (
								<Image
									key={item.name}
									className={`story-photo ${index === chapter ? "is-visible" : ""}`}
									src={item.image}
									alt=""
									fill
									sizes="100vw"
									priority={index === 0}
									style={{
										opacity,
										objectPosition: item.position,
										transform: `scale(${1.04 + local * 0.08})`,
									}}
								/>
							);
						})}
						<div className="story-shade" />
					</div>
					<header className="header">
						<button
							className="wordmark"
							onClick={() => goTo(0)}
							aria-label="Accueil Icom Telecom"
						>
							<Image
								className="logo-mark"
								src="/images/icom-logo.jpg"
								alt=""
								width={44}
								height={44}
								priority
							/>
							Icom Telecom<span className="wordmark-dot">®</span>
						</button>
						<nav aria-label="Navigation principale">
							<button className="selected" onClick={() => goTo(0)}>Notre histoire</button>
							<button onClick={explore}>La connectivité</button>
							<button onClick={() => document.getElementById("business")?.scrollIntoView({ behavior: reduced() ? "instant" : "smooth" })}>Pour les entreprises</button>
						</nav>
						<button className="about-button" onClick={() => setAboutOpen(true)}>
							Découvrir Icom Telecom <Arrow diagonal />
						</button>
					</header>
					<div className="story-topline">
						<span>UN MONDE PLUS PROCHE, AVEC Icom Telecom.</span>
						<button onClick={explore}>Voir la connectivité <Arrow diagonal /></button>
					</div>
					<section
						className="story-copy"
						aria-live="polite"
						style={{ opacity: copyOpacity }}
					>
						<div className="story-eyebrow">
							<span>0{chapter + 1}</span>
							<i />
							{current.label}
						</div>
						<h1>
							{current.lines[0]}
							<br />
							<span>{current.lines[1]}</span>
						</h1>
						<p>{current.description}</p>
						{(chapter === 0 || lastChapter) && (
							<button
								className="story-cta"
								onClick={() => (lastChapter ? explore() : goTo(1))}
							>
								{lastChapter ? "Trouver votre connexion" : "Suivre l’histoire"}
								<span><Arrow /></span>
							</button>
						)}
					</section>
					<div className="story-caption">
						<span>LES MOMENTS QUI COMPTENT.</span>
						<p>{current.caption}</p>
					</div>
					<footer className="story-footer">
						<button className="story-scroll" onClick={() => (lastChapter ? explore() : goTo(chapter + 1))}>
							<span className="scroll-icon"><i /></span>
							{lastChapter ? "VOTRE HISTOIRE COMMENCE ICI" : "DÉFILER POUR CONTINUER"}
						</button>
						<nav className="story-timeline" aria-label="Chapitres de l’histoire">
							{chapters.map((item, index) => (
								<button
									key={item.name}
									className={index === chapter ? "is-current" : index < chapter ? "is-complete" : ""}
									data-analytics="story_chapter"
									data-analytics-label={item.name}
									onClick={() => goTo(index)}
									aria-label={`Chapitre ${index + 1} : ${item.name}`}
									aria-current={index === chapter ? "step" : undefined}
								>
									<span className="story-step-track"><i style={{ transform: `scaleX(${index < chapter ? 1 : index === chapter ? local : 0})` }} /></span>
									<span className="story-step-title">{item.name}</span>
								</button>
							))}
						</nav>
						<button className={`sound-button ${sound ? "on" : ""}`} onClick={toggleSound} aria-pressed={sound}>
							<span className="sound-bars">{[0, 1, 2, 3, 4].map((i) => <i key={i} />)}</span>
							SON {sound ? "ACTIVÉ" : "DÉSACTIVÉ"}
						</button>
					</footer>
				</div>
			</div>
			<Website onReplay={() => goTo(0)} />
			<dialog
				className="story-dialog"
				ref={dialog}
				onClose={() => setAboutOpen(false)}
				onClick={(event) => {
					if (event.target === event.currentTarget) setAboutOpen(false);
				}}
			>
				<div className="about-dialog">
					<button
						autoFocus
						className="close-dialog"
						onClick={() => setAboutOpen(false)}
						aria-label="Fermer la fenêtre"
					>
						×
					</button>
					<span className="eyebrow">Icom Telecom / TÉLÉCOMMUNICATIONS</span>
					<h2>
						Plus qu’une connexion.
						<br />
						Plus proche.
					</h2>
					<p>
						Nous rapprochons les particuliers, les foyers et les entreprises de ce qui compte.
						Grâce au mobile, à la fibre et à un réseau pensé autour d’une idée humaine :
						nous sommes plus forts ensemble.
					</p>
					<button
						className="journey-button"
						onClick={() => {
							setAboutOpen(false);
							explore();
						}}
					>
						Trouver votre connexion <Arrow />
					</button>
				</div>
			</dialog>
		</main>
	);
}
