import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState, type ComponentType, type FormEvent, type ReactNode } from "react";
import {
  ArrowRight,
  Award,
  BrainCircuit,
  Check,
  Cloud,
  Code2,
  Copy,
  Database,
  Download,
  ExternalLink,
  Github,
  GraduationCap,
  Layers,
  Linkedin,
  LoaderCircle,
  Mail,
  Mic,
  Send,
  Server,
  Shield,
  Sparkles,
} from "lucide-react";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";
import { Toaster } from "@/components/ui/sonner";

const CV_URL = "./CV_Ianjaner_Beltran.pdf";
const EMAIL = "ianjaner55@gmail.com";
const SITE_URL = "https://ianjaner75.github.io/ianjaner-55/";
const DESCRIPTION =
  "Portafolio de Ianjaner Beltrán: Análisis de Datos, Machine Learning, IA generativa (LLMs, RAG y agentes), Ciberseguridad y desarrollo backend con Python, SQL, Power BI, Oracle Cloud, Java y Spring Boot.";

const contactSchema = z.object({
  name: z.string().trim().min(2, "Escribe tu nombre (mínimo 2 caracteres).").max(100, "El nombre no puede superar 100 caracteres."),
  email: z.string().trim().email("Escribe un correo electrónico válido.").max(255, "El correo no puede superar 255 caracteres."),
  message: z.string().trim().min(10, "Cuéntame un poco más (mínimo 10 caracteres).").max(2000, "El mensaje no puede superar 2000 caracteres."),
});

type Icon = ComponentType<{ className?: string }>;

type Project = {
  title: string;
  context: string;
  desc: string;
  tags: string[];
  link?: string;
};

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Ianjaner Beltrán | Analista de Datos, Data Engineer Jr. e IA Aplicada" },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: "Portafolio | Ianjaner Beltrán — Datos, IA y Backend" },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { property: "og:url", content: SITE_URL },
      { name: "twitter:card", content: "summary" },
      { name: "twitter:title", content: "Portafolio | Ianjaner Beltrán — Datos, IA y Backend" },
      { name: "twitter:description", content: DESCRIPTION },
    ],
    links: [{ rel: "canonical", href: SITE_URL }],
  }),
  component: Index,
});

const NAV = [
  { href: "#about", label: "Sobre mí" },
  { href: "#experience", label: "Experiencia" },
  { href: "#skills", label: "Stack" },
  { href: "#certs", label: "Logros" },
  { href: "#projects", label: "Proyectos" },
  { href: "#contact", label: "Contacto" },
];

const EXPERIENCE = [
  {
    role: "Desarrollador de Software",
    company: "Innova Systems · Híbrido, Bogotá",
    date: "Mar 2024 – Nov 2025",
    bullets: [
      "Análisis y modelado de datos mediante consultas SQL complejas sobre PostgreSQL y SQL Server, optimizando persistencia con Spring Data JPA.",
      "Diseño y desarrollo de APIs RESTful escalables con Java 21 y Spring Boot para exponer, transformar e integrar datos.",
      "Control de acceso y protección de datos con Spring Security y JWT; contenerización con Docker para despliegue en GCP y OCI.",
      "Uso de herramientas de IA generativa en el flujo de desarrollo para pruebas, documentación y optimización SQL bajo SCRUM (Jira, Git/GitHub).",
    ],
  },
  {
    role: "Ciencia de Datos e IA",
    company: "GCI World 2026 · Matsuo-Iwasawa Lab, Universidad de Tokio",
    date: "Sep 2026 – Dic 2026",
    bullets: [
      "Análisis exploratorio, pruebas estadísticas, ingeniería de características, modelado predictivo (XGBoost) y competencias de datos con Python y SQL.",
    ],
  },
  {
    role: "Ruta Tech AI Builder & Hackathon",
    company: "Oracle Next Education · ONE G10 · Alura LATAM + Oracle",
    date: "Jun 2026 – Nov 2026",
    bullets: [
      "Programa de 262 horas: IA generativa, arquitecturas RAG, agentes con LangChain/LangGraph y finalista del Demo Day con CommunityLab desplegado en OCI.",
    ],
  },
  {
    role: "Analista de Visualización de Datos",
    company: "Proyecto Académico · UDFJC",
    date: "Oct 2025 – Nov 2025",
    bullets: [
      "Diseño y construcción de dashboards interactivos en Microsoft Power BI con medidas DAX para seguimiento de indicadores educativos.",
    ],
  },
  {
    role: "Asesor de Ventas y Atención al Cliente",
    company: "Comercio Minorista",
    date: "Ene 2024 – Nov 2024",
    bullets: [
      "Atención directa a clientes, manejo de caja, comunicación efectiva, resolución de problemas y orientación a resultados.",
    ],
  },
];

const SKILLS: { title: string; icon: Icon; items: string[] }[] = [
  {
    title: "Datos y BI",
    icon: Database,
    items: ["Python", "SQL", "PostgreSQL", "SQL Server", "MySQL", "Microsoft Power BI", "DAX", "Microsoft Fabric", "Pandas", "Scikit-learn", "XGBoost"],
  },
  {
    title: "IA Aplicada",
    icon: BrainCircuit,
    items: ["Machine Learning", "LLMs", "Arquitecturas RAG", "Agentes de IA", "LangChain", "LangGraph", "FAISS", "Supabase"],
  },
  {
    title: "Backend y Arquitectura",
    icon: Server,
    items: ["Java 21", "Spring Boot 3", "Spring Data JPA", "Spring Security", "JWT", "FastAPI", "APIs RESTful", "Microservicios", "Kotlin"],
  },
  {
    title: "Cloud y DevOps",
    icon: Cloud,
    items: ["Oracle Cloud Infrastructure (OCI)", "Google Cloud Platform (GCP)", "Docker", "Git", "GitHub", "GitHub Actions (CI/CD)", "SCRUM"],
  },
  {
    title: "Ciberseguridad · Respaldo",
    icon: Shield,
    items: ["Endpoint Security", "Network Defense", "Cyber Threat Management", "Evaluación de vulnerabilidades", "Cisco Packet Tracer"],
  },
];

const ACHIEVEMENTS: { icon: Icon; title: string; issuer: string; year: string; desc: string }[] = [
  {
    icon: BrainCircuit,
    title: "Oracle Cloud Infrastructure Certified AI Foundations Associate",
    issuer: "Oracle",
    year: "2026",
    desc: "Fundamentos de IA, Machine Learning, Deep Learning, LLMs e IA Generativa en OCI.",
  },
  {
    icon: Cloud,
    title: "Oracle Cloud Infrastructure Certified Foundations Associate",
    issuer: "Oracle",
    year: "2025",
    desc: "Cómputo, redes, almacenamiento, seguridad y arquitectura cloud en OCI.",
  },
  {
    icon: Shield,
    title: "Ruta de Ciberseguridad · 4 certificaciones",
    issuer: "Cisco Networking Academy · MinTIC",
    year: "2026",
    desc: "Cyber Threat Management, Network Defense, Endpoint Security, Introduction to Cybersecurity y Cisco Packet Tracer.",
  },
  {
    icon: Code2,
    title: "Python Essentials 1 y 2",
    issuer: "Cisco Networking Academy / Python Institute",
    year: "2026",
    desc: "Programación avanzada en Python 3, POO y arquitectura multi-módulo.",
  },
  {
    icon: Database,
    title: "Analítica con Power BI y Copilot en Microsoft Fabric",
    issuer: "Intelligent Training",
    year: "2026",
    desc: "Nivel avanzado / curso PL-300T00. Modelado analítico, DAX y productividad con Copilot sobre plataformas de datos.",
  },
  {
    icon: GraduationCap,
    title: "Inglés B2 (MCER)",
    issuer: "British Council EnglishScore · 416/599 + English without Borders · 100 h",
    year: "2026",
    desc: "Acreditación oficial de competencia profesional en inglés.",
  },
  {
    icon: Mic,
    title: "Ponente Internacional · CICOM 2025",
    issuer: "15.º Congreso Internacional de Computación",
    year: "Oct 2025",
    desc: "Presentación del artículo técnico sobre udParents y grado de Tecnólogo con Mención Meritoria (4,9/5,0).",
  },
];

const PROJECTS: Project[] = [
  {
    title: "Predicción de Churn y Retención con ML",
    context: "GCI World 2026 · Universidad de Tokio",
    desc: "Análisis de retención sobre 100.000 clientes y 100 variables en el Matsuo-Iwasawa Lab. Validación estadística (p < 0,001), 15 ratios de negocio, XGBoost (ROC-AUC 0,702; lift 1,52x en el top 20% de riesgo) y diseño de piloto A/B con 361% de ROI proyectado.",
    tags: ["Python", "XGBoost", "Feature Engineering", "SQL", "A/B Testing"],
  },
  {
    title: "CommunityLab",
    context: "Finalista Hackathon ONE G10 · Equipo 32",
    desc: "Plataforma con IA que analiza conversaciones de comunidades digitales y genera contenido para redes, FAQs y newsletter con revisión humana, desplegada en Oracle Cloud. Rol: desarrollo full stack e integración de backend e IA.",
    tags: ["IA Generativa", "LangGraph", "Gemini", "OCI", "Next.js", "TypeScript"],
    link: "https://github.com/No-Country-simulation/G10-CommunityLabE32",
  },
  {
    title: "AluraAgente RAG Pro",
    context: "Agente Inteligente de Documentos · ONE G10",
    desc: "Agente RAG con modo dual para consultar archivos PDF y CSV con citas de página, memoria conversacional y persistencia de chats y documentos en Supabase.",
    tags: ["Python", "RAG", "LangChain", "Groq", "FAISS", "Streamlit", "Supabase"],
    link: "https://github.com/ianjaner75/-alura-agente-rag-pro",
  },
  {
    title: "Proyecto Fintech (Krypton)",
    context: "Predicción de Churn",
    desc: "Líder de desarrollo Backend en un ecosistema de microservicios integrado con un motor de Machine Learning en Python para predecir el abandono de clientes de tarjetas de crédito.",
    tags: ["Java 21", "Spring Boot 3", "Python ML", "PostgreSQL", "Spring Security", "Docker", "GCP"],
    link: "https://github.com/ianjaner75/Proyecto-Fintech-Alura-Oracle",
  },
  {
    title: "udParents",
    context: "App de Control Parental · CICOM 2025",
    desc: "Aplicación Android de control parental con monitoreo y sincronización en tiempo real en la nube. Proyecto de grado con Mención Meritoria presentado en CICOM 2025.",
    tags: ["Kotlin", "Jetpack Compose", "MVVM", "Firebase", "Cloud Firestore"],
    link: "https://github.com/ianjaner75/udParents-Control-Parental",
  },
];

const NETWORK_NODES = [
  { x: 4, y: 18, r: 1.8 }, { x: 12, y: 42, r: 2.4 }, { x: 20, y: 15, r: 1.6 },
  { x: 25, y: 66, r: 2.2 }, { x: 34, y: 34, r: 1.7 }, { x: 42, y: 78, r: 2.5 },
  { x: 48, y: 12, r: 1.8 }, { x: 55, y: 48, r: 2.3 }, { x: 63, y: 24, r: 1.5 },
  { x: 70, y: 68, r: 2.1 }, { x: 77, y: 38, r: 2.6 }, { x: 85, y: 12, r: 1.8 },
  { x: 91, y: 55, r: 2.2 }, { x: 97, y: 28, r: 1.6 }, { x: 8, y: 84, r: 1.7 },
  { x: 31, y: 92, r: 1.5 }, { x: 59, y: 91, r: 2.1 }, { x: 82, y: 88, r: 1.8 },
  { x: 95, y: 82, r: 2.4 }, { x: 50, y: 64, r: 1.4 },
];

const NETWORK_LINKS: [number, number][] = [
  [0, 1], [0, 2], [1, 2], [1, 3], [1, 14], [2, 4], [2, 6], [3, 4], [3, 14],
  [3, 15], [4, 6], [4, 7], [4, 15], [5, 15], [5, 16], [5, 19], [6, 7], [6, 8],
  [7, 8], [7, 10], [7, 19], [8, 10], [8, 11], [9, 10], [9, 16], [9, 17], [9, 19],
  [10, 11], [10, 12], [10, 13], [11, 13], [12, 13], [12, 18], [12, 17], [13, 18],
  [14, 15], [16, 17], [17, 18],
];

function NeuralNetwork({ className }: { className: string }) {
  return (
    <svg
      className={`pointer-events-none ${className}`}
      viewBox="0 0 100 100"
      preserveAspectRatio="none"
      aria-hidden="true"
      focusable="false"
    >
      {NETWORK_LINKS.map(([fromIndex, toIndex]) => {
        const from = NETWORK_NODES[fromIndex];
        const to = NETWORK_NODES[toIndex];
        if (!from || !to) return null;
        return (
          <line
            key={`${fromIndex}-${toIndex}`}
            x1={from.x}
            y1={from.y}
            x2={to.x}
            y2={to.y}
            className="stroke-primary"
            strokeWidth="0.09"
            strokeOpacity="0.5"
            vectorEffect="non-scaling-stroke"
          />
        );
      })}
      {NETWORK_NODES.map((node) => (
        <circle
          key={`${node.x}-${node.y}`}
          cx={node.x}
          cy={node.y}
          r={node.r / 5}
          className="fill-accent"
          fillOpacity="0.8"
        />
      ))}
    </svg>
  );
}

function useReveal() {
  useEffect(() => {
    const elements = document.querySelectorAll<HTMLElement>(".reveal");
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("in-view");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08 },
    );
    elements.forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, []);
}

function Index() {
  useReveal();
  const [open, setOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [copied, setCopied] = useState(false);
  const [formStatus, setFormStatus] = useState<"idle" | "success" | "error">("idle");
  const [formMessage, setFormMessage] = useState("");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const parsed = contactSchema.safeParse({
      name: data.get("name"),
      email: data.get("email"),
      message: data.get("message"),
    });

    if (!parsed.success) {
      const message = parsed.error.issues[0]?.message ?? "Revisa los campos del formulario.";
      setFormStatus("error");
      setFormMessage(message);
      toast.error(message);
      return;
    }

    setIsSubmitting(true);
    setFormStatus("idle");
    setFormMessage("");

    try {
      const response = await fetch("https://formsubmit.co/ajax/ianjaner55@gmail.com", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          ...parsed.data,
          _subject: "Nuevo mensaje desde tu Portafolio",
          _captcha: "false",
        }),
      });
      const result = (await response.json()) as { success?: boolean | string; message?: string };
      if (!response.ok || result.success === false || result.success === "false") {
        throw new Error(result.message || "No se pudo enviar el mensaje.");
      }

      form.reset();
      setFormStatus("success");
      setFormMessage("¡Mensaje enviado! Te responderé pronto.");
      toast.success("¡Mensaje enviado! Te responderé pronto.");
    } catch {
      const message = "No se pudo enviar el mensaje. Inténtalo de nuevo o escríbeme directamente por correo.";
      setFormStatus("error");
      setFormMessage(message);
      toast.error(message);
    } finally {
      setIsSubmitting(false);
    }
  }

  async function handleCopyEmail() {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      toast.success("Correo copiado al portapapeles.");
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      toast.error(`No se pudo copiar. Escríbeme a ${EMAIL}.`);
    }
  }

  return (
    <div className="relative min-h-screen overflow-x-hidden bg-background text-foreground">
      <NeuralNetwork className="fixed inset-0 z-0 h-full w-full opacity-[0.08]" />
      <Toaster theme="dark" />
      <div className="relative z-10">
        <header className="fixed inset-x-0 top-0 z-50 border-b border-border/40 bg-background/80 backdrop-blur-xl">
          <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
            <a href="#hero" className="flex items-center gap-2 font-mono text-sm font-semibold" aria-label="Ir al inicio">
              <span className="grid h-8 w-8 place-items-center rounded-md bg-[var(--gradient-accent)] text-primary-foreground">IB</span>
              <span className="hidden sm:inline">ianjaner.dev</span>
            </a>
            <nav className="hidden items-center gap-7 md:flex" aria-label="Navegación principal">
              {NAV.map((item) => (
                <a key={item.href} href={item.href} className="text-sm text-muted-foreground transition-colors hover:text-foreground">
                  {item.label}
                </a>
              ))}
            </nav>
            <Button asChild size="sm" variant="outline" className="hidden border-primary/40 hover:border-primary hover:bg-primary/10 md:inline-flex">
              <a href={CV_URL} download="CV_Ianjaner_Beltran.pdf">
                <Download className="mr-1.5 h-4 w-4" /> CV
              </a>
            </Button>
            <button
              type="button"
              className="relative z-20 p-2 text-foreground md:hidden"
              onClick={() => setOpen((value) => !value)}
              aria-label={open ? "Cerrar menú" : "Abrir menú"}
              aria-expanded={open}
            >
              <div className="space-y-1.5">
                <span className="block h-0.5 w-6 bg-foreground" />
                <span className="block h-0.5 w-6 bg-foreground" />
                <span className="block h-0.5 w-4 bg-foreground" />
              </div>
            </button>
          </div>
          {open && (
            <div className="border-t border-border/40 bg-background/95 md:hidden">
              <nav className="mx-auto flex max-w-6xl flex-col px-6 py-4" aria-label="Navegación móvil">
                {NAV.map((item) => (
                  <a key={item.href} href={item.href} onClick={() => setOpen(false)} className="py-2 text-sm text-muted-foreground hover:text-foreground">
                    {item.label}
                  </a>
                ))}
                <Button asChild size="sm" className="mt-2 w-full bg-accent text-accent-foreground hover:bg-primary hover:text-primary-foreground">
                  <a href={CV_URL} download="CV_Ianjaner_Beltran.pdf">
                    <Download className="mr-1.5 h-4 w-4" /> Descargar CV
                  </a>
                </Button>
              </nav>
            </div>
          )}
        </header>

        <main>
          <section id="hero" className="relative isolate overflow-hidden pb-24 pt-32 md:pb-32 md:pt-44" style={{ background: "var(--gradient-hero)" }}>
            <div className="pointer-events-none absolute inset-0 z-0 bg-grid opacity-40" aria-hidden="true" />
            <NeuralNetwork className="absolute inset-0 z-0 h-full w-full opacity-40" />
            <div className="pointer-events-none absolute left-1/2 top-1/3 z-0 h-72 w-72 -translate-x-1/2 rounded-full bg-primary/20 blur-3xl" aria-hidden="true" />
            <div className="relative z-10 mx-auto max-w-5xl px-6 text-center">
              <div className="mx-auto mb-6 inline-flex animate-fade-up items-center gap-2 rounded-full border border-primary/30 bg-card/70 px-4 py-1.5 text-[11px] font-medium uppercase tracking-[0.16em] text-primary backdrop-blur sm:text-xs">
                <Sparkles className="h-3.5 w-3.5 shrink-0" />
                Analista de Datos · Data Engineer Jr. · IA Aplicada
              </div>
              <h1 className="animate-fade-up text-4xl font-extrabold leading-tight tracking-tight sm:text-6xl md:text-7xl">
                Ianjaner <span className="text-gradient">Beltrán</span>
              </h1>
              <p className="mx-auto mt-6 max-w-3xl text-base leading-relaxed text-muted-foreground md:text-lg">
                Transformo datos en modelos predictivos, agentes de IA y servicios backend escalables en producción. Ponente internacional en CICOM 2025.
              </p>
              <div className="mx-auto mt-7 max-w-3xl rounded-full border border-border/50 bg-card/50 px-5 py-2.5 font-mono text-[11px] leading-relaxed text-accent backdrop-blur sm:text-xs">
                LLMs · RAG · Agentes · LangChain · LangGraph · OpenAI · Claude · Gemini · Groq
              </div>
              <div className="relative z-20 mt-10 flex flex-wrap items-center justify-center gap-3">
                <Button asChild size="lg" className="animate-pulse-glow bg-accent font-semibold text-accent-foreground shadow-lg hover:bg-primary hover:text-primary-foreground">
                  <a href="#projects">Ver proyectos <ArrowRight className="ml-2 h-4 w-4" /></a>
                </Button>
                <Button asChild size="lg" variant="outline" className="border-primary/50 bg-background/70 hover:border-primary hover:bg-primary/10">
                  <a href={CV_URL} download="CV_Ianjaner_Beltran.pdf">
                    <Download className="mr-2 h-4 w-4" /> Descargar CV
                  </a>
                </Button>
              </div>
              <div className="mt-12 flex items-center justify-center gap-5 text-muted-foreground">
                <a href="https://github.com/ianjaner75" target="_blank" rel="noreferrer" className="transition hover:text-accent" aria-label="GitHub de Ianjaner">
                  <Github className="h-5 w-5" />
                </a>
                <a href="https://www.linkedin.com/in/ianjaner-beltran" target="_blank" rel="noreferrer" className="transition hover:text-primary" aria-label="LinkedIn de Ianjaner">
                  <Linkedin className="h-5 w-5" />
                </a>
                <a href={`mailto:${EMAIL}`} className="transition hover:text-accent" aria-label="Enviar correo a Ianjaner">
                  <Mail className="h-5 w-5" />
                </a>
              </div>
            </div>
          </section>

          <Section id="about" eyebrow="01 — Sobre mí" title="Datos, IA aplicada y base sólida en producción">
            <div className="grid gap-10 md:grid-cols-5">
              <div className="reveal space-y-4 leading-relaxed text-muted-foreground md:col-span-3">
                <p>
                  Tecnólogo en Sistematización de Datos de la <span className="font-semibold text-foreground">Universidad Distrital Francisco José de Caldas</span> (Mención Meritoria, promedio 4,9/5,0) y estudiante de Ingeniería Telemática. Me enfoco en <span className="text-primary">análisis de datos, ingeniería de datos e inteligencia artificial aplicada</span>: modelos de Machine Learning, LLMs, arquitecturas RAG y agentes.
                </p>
                <p>
                  Mi base es el desarrollo en producción. En Innova Systems combiné análisis y modelado de datos en SQL (PostgreSQL y SQL Server) con desarrollo backend en <span className="text-primary">Java 21, Spring Boot, Spring Security, JWT y Docker</span>. Complemento mi perfil con formación en Ciberseguridad (Cisco Networking Academy) y ponencia internacional en CICOM 2025.
                </p>
                <p>
                  Certificado en <span className="text-foreground">Oracle Cloud Infrastructure AI Foundations (2026)</span> y OCI Foundations (2025), graduado de Oracle Next Education (ONE G8 y G10) y participante en GCI World 2026 (Universidad de Tokio).
                </p>
              </div>
              <div className="reveal md:col-span-2">
                <Card className="border-border/60 bg-card/95 p-6">
                  <h3 className="mb-4 font-mono text-xs uppercase tracking-widest text-accent">Quick Facts</h3>
                  <ul className="space-y-3 text-sm">
                    <Fact k="Ubicación" v="Bogotá, Colombia · Presencial / Híbrido / Remoto" />
                    <Fact k="Stack principal" v="Python · SQL · Power BI · IA / RAG" />
                    <Fact k="Respaldo" v="Java 21 · Spring Boot · Ciberseguridad" />
                    <Fact k="Cloud" v="OCI · GCP · Docker" />
                    <Fact k="Educación" v="Tecnólogo (4,9/5,0) · Ing. Telemática (en curso)" />
                    <Fact k="Idiomas" v="Español (nativo) · Inglés B2 (British Council)" />
                  </ul>
                </Card>
              </div>
            </div>
          </Section>

          <Section id="experience" eyebrow="02 — Experiencia" title="Experiencia y formación clave">
            <div className="relative">
              <div className="absolute bottom-2 left-3 top-2 w-px bg-gradient-to-b from-primary via-accent to-transparent md:left-1/2" />
              <div className="space-y-10">
                {EXPERIENCE.map((item, index) => (
                  <div key={item.role + item.date} className={`reveal relative md:grid md:grid-cols-2 md:gap-12 ${index % 2 ? "md:[&>*:first-child]:order-2" : ""}`}>
                    <div className={`relative pl-10 md:pl-0 ${index % 2 ? "md:pl-12 md:text-left" : "md:pr-12 md:text-right"}`}>
                      <span className="absolute left-0 top-2 grid h-6 w-6 place-items-center rounded-full bg-[var(--gradient-accent)] shadow-[0_0_20px_oklch(0.72_0.19_240/0.5)] md:left-1/2 md:-translate-x-1/2">
                        <span className="h-2 w-2 rounded-full bg-background" />
                      </span>
                      <p className="font-mono text-xs uppercase tracking-widest text-accent">{item.date}</p>
                      <h3 className="mt-1 text-lg font-semibold text-foreground">{item.role}</h3>
                      <p className="mt-1 text-sm leading-relaxed text-primary">{item.company}</p>
                    </div>
                    <div className="mt-4 pl-10 md:mt-0 md:pl-12">
                      <Card className="border-border/60 bg-card/95 p-5">
                        <ul className="space-y-2 text-sm leading-relaxed text-muted-foreground">
                          {item.bullets.map((bullet) => (
                            <li key={bullet} className="flex gap-2">
                              <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent" />
                              <span>{bullet}</span>
                            </li>
                          ))}
                        </ul>
                      </Card>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </Section>

          <Section id="skills" eyebrow="03 — Stack" title="Habilidades técnicas">
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {SKILLS.map((group) => (
                <Card key={group.title} className="reveal group border-border/60 bg-card/95 p-6 transition hover:border-primary/60 hover:shadow-[0_0_30px_oklch(0.72_0.19_240/0.15)]">
                  <div className="mb-4 flex items-center gap-3">
                    <span className="grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-primary/10 text-primary transition group-hover:bg-[var(--gradient-accent)] group-hover:text-primary-foreground">
                      <group.icon className="h-5 w-5" />
                    </span>
                    <h3 className="font-semibold">{group.title}</h3>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {group.items.map((item) => (
                      <Badge key={item} variant="outline" className="border-border bg-muted/40 font-mono text-xs text-muted-foreground">{item}</Badge>
                    ))}
                  </div>
                </Card>
              ))}
            </div>
          </Section>

          <Section id="certs" eyebrow="04 — Logros" title="Certificaciones y reconocimientos">
            <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
              {ACHIEVEMENTS.map((achievement) => (
                <Card key={achievement.title} className="reveal relative overflow-hidden border-border/60 bg-card/95 p-6">
                  <div className="absolute -right-6 -top-6 h-24 w-24 rounded-full bg-[var(--gradient-accent)] opacity-10 blur-2xl" />
                  <span className="mb-4 inline-grid h-12 w-12 place-items-center rounded-xl bg-[var(--gradient-accent)] text-primary-foreground">
                    <achievement.icon className="h-6 w-6" />
                  </span>
                  <p className="font-mono text-xs uppercase tracking-widest text-accent">{achievement.year}</p>
                  <h3 className="mt-1 text-base font-semibold leading-snug">{achievement.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-primary">{achievement.issuer}</p>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{achievement.desc}</p>
                </Card>
              ))}
            </div>
          </Section>

          <Section id="projects" eyebrow="05 — Proyectos" title="Proyectos destacados">
            <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
              {PROJECTS.map((project) => (
                <Card key={project.title} className="reveal group flex flex-col border-border/60 bg-card/95 p-6 transition hover:-translate-y-1 hover:border-accent/50">
                  <div className="mb-4 flex items-center justify-between gap-4">
                    <span className="grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-accent/10 text-accent">
                      <Layers className="h-5 w-5" />
                    </span>
                    {project.link && (
                      <a href={project.link} target="_blank" rel="noreferrer" className="text-muted-foreground transition hover:text-accent" aria-label={`Repositorio de ${project.title}`}>
                        <ExternalLink className="h-4 w-4" />
                      </a>
                    )}
                  </div>
                  <p className="font-mono text-[11px] uppercase leading-relaxed tracking-wider text-accent">{project.context}</p>
                  <h3 className="mt-2 text-lg font-semibold">{project.title}</h3>
                  <p className="mt-3 flex-1 text-sm leading-relaxed text-muted-foreground">{project.desc}</p>
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {project.tags.map((tag) => (
                      <Badge key={tag} variant="outline" className="border-border bg-muted/40 font-mono text-[10px] uppercase tracking-wider text-muted-foreground">{tag}</Badge>
                    ))}
                  </div>
                  {project.link ? (
                    <a href={project.link} target="_blank" rel="noreferrer" className="mt-5 inline-flex items-center gap-1.5 text-sm font-medium text-primary transition hover:text-accent">
                      Ver en GitHub <ArrowRight className="h-3.5 w-3.5" />
                    </a>
                  ) : (
                    <p className="mt-5 inline-flex items-center gap-1.5 text-sm font-medium text-muted-foreground">
                      <GraduationCap className="h-4 w-4" /> Proyecto académico e investigación
                    </p>
                  )}
                </Card>
              ))}
            </div>
          </Section>

          <Section id="contact" eyebrow="06 — Contacto" title="Conversemos">
            <div className="grid gap-10 md:grid-cols-2">
              <div className="reveal space-y-6">
                <p className="leading-relaxed text-muted-foreground">
                  ¿Tienes una vacante o proyecto en Análisis de Datos, Data Engineering, IA aplicada o Backend? Escríbeme y respondo en menos de 24 horas.
                </p>
                <div className="space-y-3">
                  <ContactRow icon={Mail} label={EMAIL} href={`mailto:${EMAIL}`} />
                  <ContactRow icon={Linkedin} label="linkedin.com/in/ianjaner-beltran" href="https://www.linkedin.com/in/ianjaner-beltran" />
                  <ContactRow icon={Github} label="github.com/ianjaner75" href="https://github.com/ianjaner75" />
                </div>
                <Button type="button" variant="outline" onClick={handleCopyEmail} className="relative z-20 border-primary/40 hover:border-primary hover:bg-primary/10">
                  {copied ? <Check className="mr-2 h-4 w-4 text-accent" /> : <Copy className="mr-2 h-4 w-4" />}
                  {copied ? "Correo copiado" : "Copiar correo"}
                </Button>
              </div>
              <Card className="reveal relative z-20 border-border/60 bg-card p-6">
                <form onSubmit={handleSubmit} className="pointer-events-auto relative z-20 space-y-4" noValidate>
                  <div>
                    <Label htmlFor="name">Nombre</Label>
                    <Input id="name" name="name" type="text" required minLength={2} maxLength={100} autoComplete="name" placeholder="Tu nombre" className="relative z-20 mt-1.5 bg-muted/40 text-foreground" />
                  </div>
                  <div>
                    <Label htmlFor="email">Email</Label>
                    <Input id="email" name="email" type="email" required maxLength={255} autoComplete="email" placeholder="tu@email.com" className="relative z-20 mt-1.5 bg-muted/40 text-foreground" />
                  </div>
                  <div>
                    <Label htmlFor="message">Mensaje</Label>
                    <Textarea id="message" name="message" required minLength={10} maxLength={2000} rows={5} placeholder="Cuéntame sobre tu proyecto o vacante…" className="relative z-20 mt-1.5 resize-y bg-muted/40 text-foreground" />
                  </div>
                  <Button type="submit" disabled={isSubmitting} className="w-full bg-accent font-semibold text-accent-foreground shadow-lg hover:bg-primary hover:text-primary-foreground">
                    {isSubmitting ? (
                      <><LoaderCircle className="mr-2 h-4 w-4 animate-spin" /> Enviando...</>
                    ) : (
                      <>Enviar mensaje <Send className="ml-2 h-4 w-4" /></>
                    )}
                  </Button>
                  <div aria-live="polite" className="min-h-5 text-sm">
                    {formStatus === "success" && <p className="text-accent">{formMessage}</p>}
                    {formStatus === "error" && <p className="text-destructive">{formMessage}</p>}
                  </div>
                </form>
              </Card>
            </div>
          </Section>
        </main>

        <footer className="border-t border-border/40 py-8">
          <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-6 text-xs text-muted-foreground md:flex-row">
            <p>© {new Date().getFullYear()} Ianjaner Beltrán. Datos, IA y Backend.</p>
            <p className="font-mono">data · ai · backend / bogotá, co</p>
          </div>
        </footer>
      </div>
    </div>
  );
}

function Section({ id, eyebrow, title, children }: { id: string; eyebrow: string; title: string; children: ReactNode }) {
  return (
    <section id={id} className="mx-auto max-w-6xl scroll-mt-20 px-6 py-20 md:py-28">
      <div className="reveal mb-12 max-w-3xl">
        <p className="font-mono text-xs uppercase tracking-[0.3em] text-accent">{eyebrow}</p>
        <h2 className="mt-3 text-3xl font-bold tracking-tight md:text-4xl">{title}</h2>
      </div>
      {children}
    </section>
  );
}

function Fact({ k, v }: { k: string; v: string }) {
  return (
    <li className="flex flex-col gap-1 border-b border-border/40 pb-3 last:border-0 sm:flex-row sm:items-start sm:justify-between sm:gap-3">
      <span className="shrink-0 text-muted-foreground">{k}</span>
      <span className="font-medium leading-relaxed text-foreground sm:text-right">{v}</span>
    </li>
  );
}

function ContactRow({ icon: ContactIcon, label, href }: { icon: Icon; label: string; href: string }) {
  return (
    <a href={href} target={href.startsWith("http") ? "_blank" : undefined} rel="noreferrer" className="group flex items-center gap-3 rounded-lg border border-border/60 bg-card/95 p-3 transition hover:border-primary/60 hover:bg-card">
      <span className="grid h-9 w-9 shrink-0 place-items-center rounded-md bg-primary/10 text-primary transition group-hover:bg-[var(--gradient-accent)] group-hover:text-primary-foreground">
        <ContactIcon className="h-4 w-4" />
      </span>
      <span className="break-all text-sm">{label}</span>
    </a>
  );
}
