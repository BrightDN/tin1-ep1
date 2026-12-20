# Oefenexamens

Willekeurig gegenereerde oefenexamens in de stijl van de digitale toets (ANS). Open `index.html` in de browser, er is geen build of server nodig.

## Structuur

```
index.html              laadt alles; hier komt één <script>-regel per vak bij
css/style.css           uitzicht (licht en donker)
js/helpers.js           mc(), fl(), od(), op(), V() en registerSubject()
js/quiz.js              engine: examen trekken, nakijken, tonen, resultaat
subjects/<vak>.js       de vragenbank van één vak
```

## Een nieuw vak toevoegen

1. Kopieer `subjects/cybersecurity.js` naar `subjects/nieuwvak.js` en pas `id`, `title`, `chapters` en `bank` aan.
2. Voeg in `index.html` een regel toe vóór `js/quiz.js`: `<script src="subjects/nieuwvak.js"></script>`.
3. Het vak verschijnt automatisch in de keuzelijst op de startpagina.

## Vragen schrijven

Een hoofdvraag is `V(hoofdstukindex, [deelvraag, ...])`. De index telt vanaf 0 en verwijst naar `chapters`. Per examen komt elk hoofdstuk minstens één keer aan bod, daarna worden extra varianten willekeurig aangevuld. Schrijf dus meerdere varianten per hoofdstuk.

| Helper | Type | Punten | Opmerking |
|---|---|---|---|
| `mc(vraag, [juist, fout, fout, fout])` | meerkeuze | 1 | eerste optie is juist, de volgorde wordt geschud |
| `fl(vraag, ["antwoord", "alternatief"])` | invullen | 1 | hoofdletters, spaties, `-` en komma/punt worden genegeerd |
| `od(vraag, [stap1, stap2, ...])` | volgorde | 2 | items staan in de juiste volgorde, de engine schudt ze |
| `op(vraag, [punt1, punt2, ...])` | open vraag | 1 per punt | zelf nakijken via afvinklijst |

Punten per vraagtype pas je aan in `js/helpers.js`.

## Online zetten

GitHub, Settings, Pages, branch `main`, map `/ (root)`. De site staat daarna op `https://<gebruiker>.github.io/tin1-ep1/`.
