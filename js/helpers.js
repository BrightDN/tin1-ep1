/* Hulpfuncties om vragen te schrijven in subjects/*.js
   mc(vraag, [juist, fout, fout, fout])  meerkeuze, 1p, eerste optie is juist (wordt geschud)
   fl(vraag, [aanvaarde antwoorden])      invullen, 1p, hoofdletters/spaties/koppeltekens/komma-punt genegeerd
   od(vraag, [items in juiste volgorde])  volgorde, 2p, gedeeltelijke punten
   op(vraag, [afvinkpunten])              open vraag, 1p per afvinkpunt, zelf nakijken
   V(hoofdstukindex, [deelvragen])        één hoofdvraag-variant */
const mc=(q,o)=>({k:"mc",p:1,q,o}),fl=(q,a)=>({k:"fill",p:1,q,a}),od=(q,i)=>({k:"ord",p:2,q,i}),op=(q,r)=>({k:"open",p:r.length,q,r}),V=(c,s)=>({c,s});
const SUBJECTS=[];
function registerSubject(s){SUBJECTS.push(s)}
