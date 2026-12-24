import React, { Suspense, lazy, useEffect, useState } from 'react';
import {
  ArrowLeft,
  Award,
  BookOpen,
  Check,
  Menu,
  Orbit,
  Target,
  X,
} from 'lucide-react';
import CourseOverview from './CourseOverview.jsx';
import FormulaBook from './FormulaBook.jsx';
import ExamTrainer from './ExamTrainer.jsx';
import { LESSONS, getLesson } from './courseData.js';
import {
  ElectricFieldLesson,
  FoundationsLesson,
  LorentzForceLesson,
  MagneticFieldLesson,
} from './lessons/LessonFoundations.jsx';
import {
  ApplicationsLesson,
  CircleMotionLesson,
  ExperimentsLesson,
  SpecificChargeLesson,
} from './lessons/LessonAdvanced.jsx';

const PhysicsLab = lazy(() => import('./PhysicsLab.jsx'));

const LESSON_COMPONENTS = {
  grundlagen: FoundationsLesson,
  'elektrisches-feld': ElectricFieldLesson,
  magnetfeld: MagneticFieldLesson,
  lorentzkraft: LorentzForceLesson,
  kreisbahn: CircleMotionLesson,
  'spezifische-ladung': SpecificChargeLesson,
  anwendungen: ApplicationsLesson,
  'experimente': ExperimentsLesson,
};

const VALID_VIEWS = new Set(['overview', 'formulas', 'exam', 'lab', ...LESSONS.map((lesson) => lesson.id)]);

function readStorage(key, fallback) {
  if (typeof window === 'undefined') return fallback;
  try {
    const value = window.localStorage.getItem(key);
    return value ? JSON.parse(value) : fallback;
  } catch {
    return fallback;
  }
}

function writeStorage(key, value) {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Der Kurs funktioniert auch ohne verfügbaren Local Storage.
  }
}

export default function App() {
  const [view, setView] = useState(() => {
    const saved = readStorage('lorentzlab-view-v1', 'overview');
    return VALID_VIEWS.has(saved) ? saved : 'overview';
  });
  const [completed, setCompleted] = useState(() => {
    const saved = readStorage('lorentzlab-completed-v1', []);
    return Array.isArray(saved) ? saved.filter((id) => getLesson(id)) : [];
  });
  const [currentLesson, setCurrentLesson] = useState(() => {
    const saved = readStorage('lorentzlab-current-lesson-v1', LESSONS[0].id);
    return getLesson(saved)?.id ?? LESSONS[0].id;
  });
  const [examResult, setExamResult] = useState(() => readStorage('lorentzlab-exam-v1', null));
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [particleKey, setParticleKey] = useState('electron');
  const [speed, setSpeed] = useState(2e6);
  const [magneticField, setMagneticField] = useState(0.65);
  const [angle, setAngle] = useState(90);
  const [fieldDirection, setFieldDirection] = useState(-1);
  const [reverseCharge, setReverseCharge] = useState(false);

  const isLessonView = Boolean(getLesson(view));
  const LessonContent = isLessonView ? LESSON_COMPONENTS[view] : null;
  const progress = Math.round((completed.length / LESSONS.length) * 100);

  useEffect(() => writeStorage('lorentzlab-view-v1', view), [view]);
  useEffect(() => writeStorage('lorentzlab-completed-v1', completed), [completed]);
  useEffect(() => writeStorage('lorentzlab-current-lesson-v1', currentLesson), [currentLesson]);
  useEffect(() => writeStorage('lorentzlab-exam-v1', examResult), [examResult]);

  useEffect(() => {
    setMobileNavOpen(false);
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [view]);

  useEffect(() => {
    const onKeyDown = (event) => {
      if (event.key === 'Escape') setMobileNavOpen(false);
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, []);

  const navigate = (id) => {
    if (!VALID_VIEWS.has(id)) return;
    if (getLesson(id)) setCurrentLesson(id);
    setView(id);
  };

  const markMastered = (id) => {
    if (!getLesson(id)) return;
    setCompleted((current) => current.includes(id) ? current : [...current, id]);
  };

  const completeExam = (score, total) => {
    setExamResult({ score, total, date: new Date().toISOString() });
  };

  const navItems = [
    { id: 'overview', label: 'Lernpfad' },
    { id: 'formulas', label: 'Formeln' },
    { id: 'exam', label: 'Prüfung' },
    { id: 'lab', label: '3D-Labor' },
  ];

  return (
    <div className="course-app">
      <a className="course-skip-link" href="#course-content">Direkt zum Lerninhalt</a>
      <header className="course-header">
        <button type="button" className="course-brand" onClick={() => navigate('overview')} aria-label="LorentzLab Startseite">
          <span><Orbit size={24} strokeWidth={1.8} /></span>
          <strong>lorentz<span>.lab</span></strong>
          <small>Lernkurs</small>
        </button>
        <nav className={`course-main-nav ${mobileNavOpen ? 'is-open' : ''}`} aria-label="Hauptnavigation">
          {navItems.map((item) => (
            <button type="button" key={item.id} className={view === item.id || (item.id === 'overview' && isLessonView) ? 'active' : ''} onClick={() => navigate(item.id)} aria-current={view === item.id ? 'page' : undefined}>{item.label}</button>
          ))}
        </nav>
        <div className="course-header-actions">
          <button type="button" className="header-progress-pill" onClick={() => navigate('overview')} aria-label={`${completed.length} von 8 Lektionen geschafft`}>
            <span className="mini-progress-ring" style={{ '--progress-angle': `${progress * 3.6}deg` }}><span>{completed.length}</span></span>
            <span><strong>{completed.length} / 8</strong><small>Lektionen</small></span>
          </button>
          <button type="button" className="course-mobile-menu" onClick={() => setMobileNavOpen((open) => !open)} aria-label={mobileNavOpen ? 'Menü schließen' : 'Menü öffnen'} aria-expanded={mobileNavOpen}>
            {mobileNavOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </header>

      {isLessonView ? (
        <div className="course-workspace">
          <aside className="course-sidebar">
            <div className="sidebar-progress-heading"><span>DEIN LERNWEG</span><strong>{progress} %</strong></div>
            <div className="progress-track" aria-hidden="true"><span style={{ width: `${progress}%` }} /></div>
            <nav className="lesson-sidebar-nav" aria-label="Lektionen">
              {[...new Set(LESSONS.map((lesson) => lesson.phase))].map((phase) => (
                <div className="sidebar-phase" key={phase}>
                  <span>{phase}</span>
                  {LESSONS.filter((lesson) => lesson.phase === phase).map((lesson) => {
                    const isComplete = completed.includes(lesson.id);
                    return (
                      <button type="button" key={lesson.id} className={`${view === lesson.id ? 'active' : ''} ${isComplete ? 'complete' : ''}`} onClick={() => navigate(lesson.id)} aria-current={view === lesson.id ? 'page' : undefined}>
                        <span className="sidebar-lesson-number">{isComplete ? <Check size={14} /> : lesson.number}</span>
                        <span><strong>{lesson.navTitle}</strong><small>{lesson.duration} Min.</small></span>
                      </button>
                    );
                  })}
                </div>
              ))}
            </nav>
            <button type="button" className={`sidebar-exam-card ${view === 'exam' ? 'active' : ''}`} onClick={() => navigate('exam')}>
              {examResult ? <Award size={21} /> : <Target size={21} />}
              <span><strong>Prüfungstraining</strong><small>{examResult ? `${examResult.score}/${examResult.total} Punkte erzielt` : 'Am Ende: gemischte Aufgaben'}</small></span>
            </button>
          </aside>
          <main className="course-main" id="course-content">
            <div className="lesson-content-wrap" key={view}>
              <LessonContent onMastered={markMastered} mastered={completed.includes(view)} onOpenLab={() => navigate('lab')} />
              <nav className="course-bottom-nav-space" aria-label="Weiter im Kurs">
                <CourseBottomNavigation currentId={view} onNavigate={navigate} />
              </nav>
            </div>
          </main>
        </div>
      ) : (
        <main className={`course-page course-page-${view}`} id="course-content">
          {view === 'overview' && <CourseOverview completed={completed} currentLesson={currentLesson} onNavigate={navigate} onExam={() => navigate('exam')} onOpenLab={() => navigate('lab')} />}
          {view === 'formulas' && <FormulaBook onOpenLesson={navigate} />}
          {view === 'exam' && <ExamTrainer onComplete={completeExam} onOpenFormulas={() => navigate('formulas')} />}
          {view === 'lab' && (
            <div className="advanced-lab-page">
              <button type="button" className="course-text-button advanced-lab-back" onClick={() => navigate('kreisbahn')}><ArrowLeft size={16} /> Zurück zu Lektion 5</button>
              <div className="advanced-lab-intro">
                <span>OPTIONALE VERTIEFUNG · NACH LEKTION 5</span>
                <h1>Vollständiges 3D-Labor</h1>
                <p>Jetzt kannst du Teilchen, Ladungsmodell, Feldrichtung und Eintrittswinkel frei verändern. Für den ersten Einstieg nutze die vereinfachte Simulation in Lektion 5.</p>
              </div>
              <Suspense fallback={<div className="lab-loading">3D-Labor wird geladen …</div>}>
                <PhysicsLab
                  particleKey={particleKey}
                  onParticleChange={setParticleKey}
                  speed={speed}
                  onSpeedChange={setSpeed}
                  magneticField={magneticField}
                  onMagneticFieldChange={setMagneticField}
                  angle={angle}
                  onAngleChange={setAngle}
                  fieldDirection={fieldDirection}
                  onFieldDirectionChange={setFieldDirection}
                  reverseCharge={reverseCharge}
                  onReverseChargeChange={setReverseCharge}
                />
              </Suspense>
            </div>
          )}
        </main>
      )}

      <footer className="course-footer">
        <button type="button" className="course-brand footer-brand" onClick={() => navigate('overview')}><span><Orbit size={20} /></span><strong>lorentz<span>.lab</span></strong></button>
        <p>Verstehen. Ausprobieren. Prüfen.</p>
        <span>Dein Fortschritt bleibt lokal in diesem Browser.</span>
      </footer>
    </div>
  );
}

function CourseBottomNavigation({ currentId, onNavigate }) {
  const index = LESSONS.findIndex((lesson) => lesson.id === currentId);
  const previous = index > 0 ? LESSONS[index - 1] : null;
  const next = index < LESSONS.length - 1 ? LESSONS[index + 1] : null;
  return (
    <>
      <button type="button" className="course-button course-button-secondary" disabled={!previous} onClick={() => previous && onNavigate(previous.id)}><ArrowLeft size={17} />{previous ? previous.navTitle : 'Erste Lektion'}</button>
      {next ? (
        <button type="button" className="course-button course-button-primary" onClick={() => onNavigate(next.id)}>{next.navTitle}<BookOpen size={16} /></button>
      ) : (
        <button type="button" className="course-button course-button-primary" onClick={() => onNavigate('exam')}>Prüfungstraining<Target size={17} /></button>
      )}
    </>
  );
}
