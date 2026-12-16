import { useEffect, useState } from "react";
import { Award, GraduationCap, Play, Pause, Flag } from "lucide-react";
import type { PortfolioUI } from "../portfolio";

import { DegreeMap } from "./DegreeMap";

const certificates = [
  {
    title: ["Claude Code 101", "Claude Code 101"],
    issuer: "Claude Academy",
    url: "https://academy.claude.com/verify/7d9646776f37d41578cb9c43cf8541dc",
  },
  {
    title: ["Inglês C2 — Domínio pleno", "English C2 — Proficient"],
    issuer: "EF SET · 75/100",
    url: "https://cert.efset.org/pt/acZABp",
  },
  {
    title: ["Formação .NET", ".NET training"],
    issuer: "DIO · 93 h",
    url: "https://www.dio.me/certificate/0FVIPWVP/share",
  },
  {
    title: ["Inteligência Artificial Generativa", "Generative Artificial Intelligence"],
    issuer: "SENAI · 40 h",
    url: "https://www.sp.senai.br/consulta-certificado?qrcode=92826122072/15744947",
  },
] as const;

const courses = [
  { title: ["React do Zero a Maestria", "React do Zero a Maestria"], institution: "Udemy", hours: 36, finished: false },
] as const;

const startYear = 2025;
const totalSemesters = 8;
const monthsPerSemester = 6;

function courseMonth(today = new Date()) {
  const month = (today.getFullYear() - startYear) * 12 + today.getMonth() + 1;
  return Math.min(totalSemesters * monthsPerSemester, Math.max(0, month));
}

function DegreeProgress({ ui }: { ui: PortfolioUI }) {
  const [month, setMonth] = useState(courseMonth);
  const [selected, setSelected] = useState<number | null>(null);
  const [attempt, setAttempt] = useState<{ island: number; count: number } | null>(null);
  useEffect(() => {
    const refresh = () => setMonth(courseMonth());
    const timer = window.setInterval(refresh, 60_000);
    window.addEventListener("pageshow", refresh);
    document.addEventListener("visibilitychange", refresh);
    return () => {
      window.clearInterval(timer);
      window.removeEventListener("pageshow", refresh);
      document.removeEventListener("visibilitychange", refresh);
    };
  }, []);

  const current = Math.max(0, Math.ceil(month / monthsPerSemester) - 1);
  const [playing, setPlaying] = useState(false);
  const semester = Math.min(selected ?? current, current);
  const locked = attempt && attempt.island > current ? attempt : null;
  useEffect(() => {
    if (!attempt) return;
    const timer = window.setTimeout(() => setAttempt(null), 5000);
    return () => window.clearTimeout(timer);
  }, [attempt]);
  useEffect(() => {
    if (!playing) return;
    const timer = window.setTimeout(() => {
      if (semester + 1 >= current) {
        setSelected(null);
        setPlaying(false);
      } else {
        setSelected(semester + 1);
      }
    }, 780);
    return () => window.clearTimeout(timer);
  }, [playing, semester, current]);

  function visit(index: number) {
    setPlaying(false);
    if (index > current) {
      setAttempt(previous => ({ island: index, count: (previous?.count ?? 0) + 1 }));
      return;
    }
    setAttempt(null);
    setSelected(index === current ? null : index);
  }
  const unlockDate = locked ? new Date(startYear, locked.island * monthsPerSemester, 1)
    .toLocaleDateString(ui.language === "pt" ? "pt-BR" : "en-US", { month: "long", year: "numeric" }) : "";
  const percentage = Math.round(month / (totalSemesters * monthsPerSemester) * 100);
  const year = startYear + Math.floor(semester / 2);
  const period = semester % 2 === 0 ? ui.t("Jan – Jun", "Jan – Jun") : ui.t("Jul – Dez", "Jul – Dec");
  const monthsInSemester = Math.min(6, Math.max(0, month - semester * 6));
  return (
    <article className="degree-card" data-reveal>
      <div className="degree-title">
        <div>
          <p className="work-kind"><GraduationCap size={17} /> UNIVEM</p>
          <h3>{ui.t("Ciência da Computação", "Computer Science")}</h3>
        </div>
        <strong className="degree-percent">{percentage}<small>%</small></strong>
      </div>
      <div className="degree-meter" role="progressbar" aria-label={ui.t("Tempo da graduação", "Degree timeline")} aria-valuenow={percentage} aria-valuemin={0} aria-valuemax={100}>
        <span className="degree-meter-fill" style={{ width: `${percentage}%` }}>
          {percentage > 0 && <span className="degree-meter-sparks" aria-hidden="true"><i /><i /><i /></span>}
        </span>
      </div>
      <div className="degree-dates"><span>{ui.t("Jan 2025", "Jan 2025")}</span><span><Flag size={12} /> {ui.t("Formatura · dez 2028", "Graduation · Dec 2028")}</span></div>
      <DegreeMap ui={ui} current={current} selected={semester} visit={visit} locked={locked} unlockDate={unlockDate} />
      <div className="degree-map-controls">
        <p id="semester-detail" className="semester-detail" aria-live="polite">
          <strong>{ui.t(`${semester + 1}º semestre`, `Semester ${semester + 1}`)}</strong>
          <span>{period} {year} · {semester === current && percentage < 100 ? ui.t("Você está aqui", "You are here") : ui.t(`${monthsInSemester} de 6 meses`, `${monthsInSemester} of 6 months`)}</span>
        </p>
        <button type="button" className="map-replay" onClick={() => {
          if (playing) { setPlaying(false); return; }
          setAttempt(null);
          setSelected(0);
          setPlaying(true);
        }}>
          {playing ? <Pause size={14} /> : <Play size={14} />}
          {playing ? ui.t("Pausar", "Pause") : ui.t("Ver percurso", "Play journey")}
        </button>
      </div>
      <p className="map-hint">{ui.t("Toque numa ilha para explorar o semestre.", "Pick an island to explore its semester.")}</p>
    </article>
  );
}

export function Credentials({ ui }: { ui: PortfolioUI }) {
  return (
    <section className="credentials-section home-shell" id="certificacoes" aria-labelledby="credentials-title">
      <header className="home-section-heading" data-reveal>
        <div>
          <p className="home-kicker"><Award size={15} /> {ui.t("Formação e certificações", "Education and certifications")}</p>
          <h2 id="credentials-title">{ui.t("O que estou aprendendo.", "What I’m learning.")}</h2>
        </div>
      </header>
      <div className="credentials-grid">
        <DegreeProgress ui={ui} />
        <div className="course-list" data-reveal>
          <h3><GraduationCap size={21} /> {ui.t("Certificações", "Certifications")}</h3>
          <ul>
            {certificates.map(({ title, issuer, url }) => (
              <li key={url}>
                <div>
                  <strong>{ui.t(title[0], title[1])}</strong>
                  <span>{issuer}</span>
                </div>
                <a className="course-status" data-finished="true" href={url} target="_blank" rel="noopener noreferrer"
                  aria-label={ui.t(`Ver certificado de ${title[0]}`, `View certificate for ${title[1]}`)}>
                  {ui.t("Ver certificado", "View certificate")} ↗
                </a>
              </li>
            ))}
            {courses.map(({title, institution, hours, finished}) => (
              <li key={title[0]}>
                <div>
                  <strong>{ui.t(title[0], title[1])}</strong>
                  <span>{institution} · {hours} h</span>
                </div>
                <span className="course-status" data-finished={finished}>
                  {finished ? ui.t("Concluído", "Completed") : ui.t("Em andamento", "In progress")}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
