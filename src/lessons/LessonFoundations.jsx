import React from 'react';
import {
  ElectricFieldLab,
  FoundationsExplorer,
  LorentzAngleLab,
  MagneticDirectionLab,
} from '../courseVisuals.jsx';
import {
  ContentSection,
  FormulaBlock,
  InfoCallout,
  KnowledgeCheck,
  LessonHeader,
  WorkedExample,
} from '../courseUI.jsx';

export function FoundationsLesson({ onMastered, mastered }) {
  return (
    <>
      <LessonHeader
        lesson={{ phase: 'Ankommen', number: 1, duration: 8 }}
        goals={[
          'Die Bausteine Ladung, Geschwindigkeit, Kraft und Feld unterscheiden',
          'Verstehen, warum ein Feld ohne Berührung wirken kann',
        ]}
      />
      <ContentSection eyebrow="ZUR ORIENTIERUNG" title="Zuerst ein Bild aus dem Alltag">
        <p className="course-lead">
          Du musst nicht wissen, was Ladung, Geschwindigkeit oder ein Feld bedeutet. Stell dir vor, du schiebst einen Ball: Dein Schub ist die Kraft.
          Ein Magnet kann ohne Berührung auf ihn wirken – das ist ein Feld.
        </p>
        <p className="course-small-note">Die Symbole q, v, F, E und B sind später nur Abkürzungen. Du musst sie nicht auswendig können.</p>
        <FoundationsExplorer />
      </ContentSection>
      <ContentSection title="Ein Feld ist ein Wirkungsraum">
        <div className="course-text-columns">
          <p>Stell dir ein unsichtbares Netz vor, das einen Raum ausfüllt. Sobald sich dort ein geladenes Teilchen befindet, kann dieses Netz auf es eine Kraft ausüben.</p>
          <p>Du siehst weder das Feld noch die Kraft direkt. Du erkennst ihre Wirkung an der Bewegung des Teilchens. Genau deshalb sind Skizzen und Experimente so wichtig.</p>
        </div>
        <InfoCallout title="Ganz bewusst ohne Formel">
          <p>Die Symbole q, v, F, E und B werden dir in den nächsten Lektionen Schritt für Schritt erklärt. Du musst sie jetzt noch nicht beherrschen.</p>
        </InfoCallout>
      </ContentSection>
      <KnowledgeCheck
        id="check-grundlagen"
        mastered={mastered}
        onMastered={onMastered}
        question="Was beschreibt den Begriff „Feld“ am besten?"
        options={[
          'Nur die Geschwindigkeit eines Teilchens.',
          'Einen Raum, in dem Kräfte auf geladenes Material wirken können.',
          'Die Masse eines Teilchens ohne Bewegung.',
          'Eine Formel, die immer auswendig gelernt werden muss.',
        ]}
        correct={1}
        hint="Denke an einen unsichtbaren Wirkungsraum und daran, wie du seine Wirkung beobachten kannst."
        explanation="Ein Feld beschreibt einen Raum mit Wirkweise. Seine Wirkung bemerkst du an der Kraft auf ein geladenes Teilchen."
      />
    </>
  );
}

export function ElectricFieldLesson({ onMastered, mastered }) {
  return (
    <>
      <LessonHeader
        lesson={{ phase: 'Grundlagen', number: 2, duration: 12 }}
        goals={[
          'Die Feldstärke eines Plattenkondensators mit E = U/d berechnen',
          'Den Kraftbetrag und die Wirkrichtung am Ladungsvorzeichen festmachen',
          'Längs- und Querfeld als zwei Bewegungsarten unterscheiden',
        ]}
      />
      <ContentSection eyebrow="ERST DAS BILD, DANN DIE FORMEL" title="Zwei Platten erzeugen ein elektrisches Feld">
        <p className="course-lead">
          Zwischen einer positiv und einer negativ geladenen Platte zeigt das elektrische Feld E von der positiven zur negativen Platte.
          Ein positives Teilchen wird in Feldrichtung gezogen, ein negatives genau entgegengesetzt.
        </p>
        <div className="formula-pair">
          <FormulaBlock label="FELDSTÄRKE" note="U in Volt, d in Metern, E in V/m.">
            E = U / d
          </FormulaBlock>
          <FormulaBlock label="KRAFT AUF DIE LADUNG" note="Das Vorzeichen von q bestimmt die Richtung.">
            F = q · E<br /><span className="formula-secondary">|F| = |q| · E</span>
          </FormulaBlock>
        </div>
        <ElectricFieldLab />
      </ContentSection>
      <WorkedExample title="Eine kurze Rechnung mit SI-Einheiten">
        <p>Gegeben: U = 100 V und d = 2 cm = 0,02 m. Gesucht sind E und der Kraftbetrag auf ein Elektron.</p>
        <ol className="solution-steps">
          <li>E = U/d = 100 V / 0,02 m = 5000 V/m</li>
          <li>|F| = e·E = (1,602 × 10⁻¹⁹ C) · 5000 V/m</li>
        </ol>
        <FormulaBlock label="ERGEBNIS">= 8,01 × 10⁻¹⁶ N</FormulaBlock>
      </WorkedExample>
      <ContentSection eyebrow="VERTIEFUNG · SPÄTER IN RUHIGER ATMUNG NOCH EINMAL ANSEHEN" title="Zwei Arten elektrischer Bewegung">
        <div className="course-card-grid two-columns">
          <article className="course-info-card">
            <span>01 · Längsfeld</span>
            <h3>Entlang des Feldes beschleunigt</h3>
            <p>Startet ein Teilchen aus Ruhe, wandelt die Spannung Energie in Bewegung um:</p>
            <FormulaBlock label="ENERGIEANSATZ">|q| · U = ½ · m · v²</FormulaBlock>
            <p>Daraus folgt für den Geschwindigkeitsbetrag v = √(2|q|U/m).</p>
          </article>
          <article className="course-info-card">
            <span>02 · Querfeld</span>
            <h3>Geradeaus plus seitliche Ablenkung</h3>
            <p>Im Feld fliegt das Teilchen zunächst horizontal weiter. Senkrecht dazu wirkt eine konstante Kraft:</p>
            <FormulaBlock label="ÜBERLAGERUNG">x = v₀ · t<br />y = qE/(2m) · t²</FormulaBlock>
            <p>Die Kombination erzeugt eine Parabelbahn.</p>
          </article>
        </div>
      </ContentSection>
      <KnowledgeCheck
        id="check-elektrisch"
        mastered={mastered}
        onMastered={onMastered}
        question="Warum zeigt die elektrische Kraft auf ein Elektron entgegengesetzt zum Feld E?"
        options={[
          'Weil Elektronen immer langsamer fliegen als Protonen.',
          'Weil das Vorzeichen von q negativ ist und F = qE gilt.',
          'Weil das Magnetfeld die Kraft umkehrt.',
          'Weil der Plattenabstand die Richtung bestimmt.',
        ]}
        correct={1}
        hint="In der Vektorgleichung F = qE steht das Vorzeichen von q direkt mit in der Gleichung."
        explanation="Für ein Elektron ist q negativ. Multipliziert man E mit dieser negativen Ladung, zeigt F entgegengesetzt zu E."
      />
    </>
  );
}

export function MagneticFieldLesson({ onMastered, mastered }) {
  return (
    <>
      <LessonHeader
        lesson={{ phase: 'Grundlagen', number: 3, duration: 12 }}
        goals={[
          'Die Symbole ⊗ und ⊙ für die Feldrichtung sicher lesen',
          'Die Rechte-Hand-Regel in drei Schritten anwenden',
          'Den Kraftpfeil bei negativer Ladung umkehren',
        ]}
      />
      <ContentSection eyebrow="RICHTUNGEN SIND ENTSCHEIDEND" title="Magnetfeld: Was bedeuten die Symbole?">
        <p className="course-lead">
          Ein Magnetfeld B hat eine Richtung. In einer zweidimensionalen Skizze zeigen wir diese Richtung mit Symbolen:
          ⊗ bedeutet „in die Tafel hinein“ und ⊙ bedeutet „aus der Tafel heraus“. Das erinnert an den Pfeilende- und Pfeilspitzenblick.
        </p>
        <MagneticDirectionLab />
      </ContentSection>
      <ContentSection eyebrow="RECHTE-HAND-REGEL" title="So bestimmst du v × B">
        <div className="right-hand-steps">
          <article><span>1</span><div><strong>Zeigefinger: v</strong><p>Zeige in die Bewegungsrichtung des positiv geladenen Teilchens.</p></div></article>
          <article><span>2</span><div><strong>Mittelfinger: B</strong><p>Richte ihn in die Magnetfeldrichtung aus.</p></div></article>
          <article><span>3</span><div><strong>Daumen: v × B</strong><p>Der Daumen gibt die Richtung für eine positive Ladung an.</p></div></article>
        </div>
        <InfoCallout title="Elektron nicht vergessen!" type="warning">
          <p>Die Regel liefert zunächst v × B. Für einen Elektron ist q negativ, deshalb zeigt die tatsächliche Lorentzkraft entgegengesetzt zum Daumen.</p>
        </InfoCallout>
      </ContentSection>
      <KnowledgeCheck
        id="check-magnetfeld"
        mastered={mastered}
        onMastered={onMastered}
        question="Ein positives Teilchen fliegt nach rechts. B zeigt in die Tafel. Wohin zeigt v × B?"
        options={['Nach unten.', 'Nach links.', 'Nach oben.', 'Es gibt keine Richtungswirkung.']}
        correct={2}
        hint="Verändere im Labor zuerst nur das Ladungsvorzeichen und beobachte, wie sich der Kraftpfeil bewegt. Für positives q entspricht F der Richtung von v × B."
        explanation="Bei v nach rechts und B in die Tafel zeigt v × B für eine positive Ladung nach oben. Ein Elektron würde nach unten abgelenkt."
      />
    </>
  );
}

export function LorentzForceLesson({ onMastered, mastered }) {
  return (
    <>
      <LessonHeader
        lesson={{ phase: 'Lorentzkraft', number: 4, duration: 15 }}
        goals={[
          'Den vektoriellen Zusammenhang und den Kraftbetrag unterscheiden',
          'α als Winkel zwischen v und B richtig bestimmen',
          'Die Sonderfälle 0°, 90° und 180° sicher zuordnen',
        ]}
      />
      <ContentSection eyebrow="DIE ZENTRALE GLEICHUNG" title="Zwei Schreibweisen, eine Idee">
        <p className="course-lead">
          Die vektorielle Gleichung beschreibt Kraftbetrag und Richtung gemeinsam. Für die Rechnung benutzt du meist den Betrag.
          α ist dabei immer der Winkel zwischen der Geschwindigkeitsrichtung v und der Feldrichtung B – nicht beliebig ein Winkel in der Skizze.
        </p>
        <div className="formula-pair lorentz-formulas">
          <FormulaBlock label="VEKTORIELL · RICHTUNG + BETRAG">F = q · (v × B)</FormulaBlock>
          <FormulaBlock label="ALS RECHENWEG · BETRAG">|F| = |q| · v · B · sin(α)</FormulaBlock>
        </div>
        <LorentzAngleLab />
      </ContentSection>
      <ContentSection title="Drei Sonderfälle, die du in der Prüfung kennen musst">
        <div className="course-card-grid three-columns special-case-grid">
          <article className="course-info-card"><span>α = 0° oder 180°</span><h3>Keine magnetische Kraft</h3><p>sin(α) = 0. Das Teilchen fliegt geradlinig weiter.</p></article>
          <article className="course-info-card"><span>α = 90°</span><h3>Kraft ist maximal</h3><p>sin(α) = 1. Bei senkrechtem Eintritt entsteht eine Kreisbahn.</p></article>
          <article className="course-info-card"><span>sonstiger Winkel</span><h3>Eine Helix kann entstehen</h3><p>v wird in zwei Komponenten zerlegt. Das kommt in der nächsten Lektion.</p></article>
        </div>
      </ContentSection>
      <InfoCallout title="Wichtig für die Richtung">
        <p>|q| ist immer positiv und wird nur für den Kraftbetrag verwendet. Das Vorzeichen von q bestimmt dagegen, ob F mit v × B übereinstimmt oder entgegengesetzt ist.</p>
      </InfoCallout>
      <KnowledgeCheck
        id="check-lorentzkraft"
        mastered={mastered}
        onMastered={onMastered}
        question="Alle übrigen Werte bleiben gleich. Wie ändert sich der Kraftbetrag, wenn α von 90° auf 30° sinkt?"
        options={[
          'Er wird doppelt so groß.',
          'Er bleibt unverändert.',
          'Er wird halbiert.',
          'Die Kraft verschwindet vollständig.',
        ]}
        correct={2}
        hint="sin(90°) = 1 und sin(30°) = 0,5. Setze beide Werte in den Sinus-Faktor der Formel ein."
        explanation="Der Sinus-Faktor sinkt von 1 auf 0,5. Deshalb wird auch der Kraftbetrag halbiert; bei 0° oder 180° wäre er null."
      />
    </>
  );
}
