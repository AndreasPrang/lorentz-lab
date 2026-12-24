# LorentzLab – Physik von Grund auf lernen

Interaktiver, deutschsprachiger Lernkurs zur **Lorentzkraft und Bewegung geladener Teilchen in Feldern** für den Berliner Physik-Leistungskurs.

## Start

```bash
npm install
npm run dev
```

Die App startet unter [http://localhost:5173](http://localhost:5173).

## Der neue geführte Lernweg

Statt einer langen Fachseite führt der Kurs in acht einzelnen Lektionen von null bis zur Prüfungsvorbereitung:

1. **Felder verstehen:** Ladung, Geschwindigkeit, Kraft und Feld ohne Vorwissen.
2. **Elektrisches Feld:** Feldstärke, Kraft, Beschleunigung sowie Längs- und Querfeld.
3. **Magnetfeld & Rechte Hand:** Feld Symbole und Richtungsbestimmung.
4. **Lorentzkraft:** vektorielle Gleichung, Kraftbetrag, Winkel und Sonderfälle.
5. **Kreisbahn & Helix:** vereinfachte Animation, Herleitung von Radius und Umlaufzeit.
6. **Spezifische Ladung e/m:** Energieansatz, Bahngleichung und interaktiver Rechner.
7. **Anwendungen:** Geschwindigkeitsfilter, Massenspektrometer und Hall-Effekt.
8. **Experimentieren & messen:** Fadenstrahlröhre, Stromleiter, Millikan-Versuch und Messwertauswertung.

Jede Lektion enthält Lernziele, eine Erklärung in verständlicher Sprache, Visualisierungen oder Rechner sowie einen Verstehenscheck. Der Fortschritt und die zuletzt geöffnete Ansicht werden lokal im Browser gespeichert; ein Konto ist nicht erforderlich.

Danach stehen zwei getrennte Bereiche zur Verfügung:

- **Formelbuch:** Formeln, Bedeutung, SI-Einheiten, typische Fehler und Druckfunktion.
- **Prüfungstraining:** zehn gemischte Aufgaben mit Multiple Choice, numerischen Eingaben, offenen Aufgaben, Musterlösungen und Selbsteinschätzung.

Das vollständige **3D-Labor** bleibt als optionale Vertiefung nach Lektion 5 verfügbar. Es wird erst bei Bedarf geladen.

## Physik und didaktische Grenzen

Die Rechnungen verwenden das klassische, nichtrelativistische Modell. Die Bahnen der vereinfachten und der 3D-Simulation sind nicht maßstabsgetreu; die numerischen SI-Werte sind für Berechnungen maßgeblich. Relative Effekte werden als Modellgrenze erläutert.

Digitale Simulationen und Beispielwerte **ergänzen** den Unterricht, aber sie ersetzen keine reale Versuchsdurchführung, Messdatenerhebung, fachliche Diskussion oder Lehrkraft. Reale Experimente sollten nur mit geeigneter und betreuter Apparatur durchgeführt werden.

Die ausführliche Orientierung am Berliner Rahmenlehrplan steht in `BERLIN_LEHRPLAN.md`.

## Tests und Produktions-Build

```bash
npm test
npm run build
```

Die Node-Tests prüfen unter anderem Kraftbetrag, Bahnradius, Umlaufzeit, Eintrittswinkel, Ladungsvorzeichen, spezifische Ladung sowie elektrische Längs- und Querfelder.
