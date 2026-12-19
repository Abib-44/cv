import cvStyles from '../css/cv-studio.css?inline';

const FIXED = { fullName: "El Habib Benaboud" };
const THEMES = {
  pdf:{accent:"#1d5c63"}, modern:{accent:"#2563eb"}, sidebar:{accent:"#a8763c"},
  bold:{accent:"#be123c"}, classic:{accent:"#111111"}, minimal:{accent:"#111111"},
  ats:{accent:"#1f2937"}, editorial:{accent:"#7a2e2e"}, compact:{accent:"#0f4c81"}
};
const FONTS = {Inter:"'Inter',sans-serif",Lato:"'Lato',sans-serif",Poppins:"'Poppins',sans-serif","Source Sans":"'Source Sans 3',sans-serif",Merriweather:"'Merriweather',serif",Playfair:"'Playfair Display',serif",Arial:"Arial,Helvetica,sans-serif",Georgia:"Georgia,'Times New Roman',serif"};
const PALETTES = [
  {a:"#1d5c63",b:"#14202b"},{a:"#2563eb",b:"#14202b"},
  {a:"#2f6f4e",b:"#1f2e26"},{a:"#be123c",b:"#2a1218"},
  {a:"#7c3aed",b:"#1e1b3a"},{a:"#a8763c",b:"#1f2e26"},{a:"#111111",b:"#111111"},
  {a:"#1e3a8a",b:"#0f1a3a"},{a:"#0f766e",b:"#10302e"},{a:"#059669",b:"#0b2e22"},{a:"#475569",b:"#1e293b"},
  {a:"#c2410c",b:"#2b1608"},{a:"#be185d",b:"#2a0f1d"},{a:"#86198f",b:"#2a0f2e"},{a:"#9a3412",b:"#2b1a12"},{a:"#0284c7",b:"#0c2a3d"}
];
const TEXT_PRESETS = [
  {i:"#1b2430",t:"#4a5563"},{i:"#000000",t:"#222222"},{i:"#2b2b2b",t:"#555555"}
];
const SECTION_KEYS = ["contact","stats","profil","experience","tags","projets","competences","formation","certifs","langues","softskills","loisirs","infos","liens"];
const DEFAULT_ORDER = ["profil","experience","projets","competences","formation","certifs","langues","softskills","loisirs","infos"];
const HEADER_KEYS = ["role","availability","avatar"];
const STYLE_DEF = {ink:"#1b2430",text:"#4a5563",band:"#14202b",bandText:"#ffffff",bg:"#ffffff",link:"#1a56db",font:"Inter",size:12,space:1,margin:15};
const THEME_STYLE = {sidebar:{band:"#1f2e26",bg:"#f7f3ec"},ats:{font:"Arial",ink:"#111111",text:"#333333"},editorial:{font:"Georgia",ink:"#1a1a1a",text:"#3d3d3d"},compact:{size:11.5,space:.85,margin:13}};
const MAX_PRESETS = 5;
const MIN_BODY_PX = 9;
const BASE_CONTACT = ["location","phone","email"];
const LANGS = ["fr","en","it"];

const CATEGORIES = {
  info:{hideSections:[],hideTechLinks:false},
  sante:{hideSections:["projets"],hideTechLinks:true},
  compta:{hideSections:["projets"],hideTechLinks:true},
  general:{hideSections:["projets"],hideTechLinks:true}
};
const TECH_LINK = /github|gitlab|bitbucket|portfolio|stackoverflow/i;
function categoryHide(d,cat){
  const c=CATEGORIES[cat]||CATEGORIES.info, h=[...c.hideSections];
  if(c.hideTechLinks) arr(d.links).forEach((l,i)=>{ if(TECH_LINK.test((l.label||"")+" "+(l.url||""))) h.push("link:"+i); });
  return h;
}
function applyCategory(d,cat){ d.category=CATEGORIES[cat]?cat:"info"; d.hide=categoryHide(d,d.category); }

const DICT = {
  cardsTitle:["Personnalisation","Customization","Personalizzazione"],
  brandSub:["Éditeur de CV","CV editor","Editor di CV"],
  presetTitle:["Modèles de contenu (5 maximum)","Content templates (5 max)","Modelli di contenuto (max 5)"],
  resetTitle:["Recharger le modèle choisi","Reload the selected template","Ricarica il modello scelto"],
  restoreBuiltin:["Restaurer les modèles d'origine","Restore the original templates","Ripristina i modelli originali"],
  exportPdf:["Exporter PDF","Export PDF","Esporta PDF"],
  exportPdfTitle:["PDF A4 (texte sélectionnable, liens cliquables)","A4 PDF (selectable text, clickable links)","PDF A4 (testo selezionabile, link cliccabili)"],
  scopeTitle:["Contenu du PDF exporté","Exported PDF content","Contenuto del PDF esportato"],
  exportTitle:["Exporter","Export","Esporta"],
  scopeCv:["CV","CV","CV"],
  scopeBoth:["CV + Lettre","CV + Letter","CV + Lettera"],
  scopeLetter:["Lettre","Letter","Lettera"],
  html:["HTML","HTML","HTML"],
  htmlTitle:["Télécharger le CV en fichier HTML","Download the CV as an HTML file","Scarica il CV come file HTML"],
  copy:["Copier","Copy","Copia"],
  copyTitle:["Copier le code HTML du CV","Copy the CV HTML code","Copia il codice HTML del CV"],
  print:["Imprimer","Print","Stampa"],
  printTitle:["Impression du navigateur","Browser print","Stampa del browser"],
  docTitleLabel:["Nom du fichier PDF (modifiable)","PDF file name (editable)","Nome del file PDF (modificabile)"],
  docTitleAuto:["Revenir au nom automatique (nom, poste, entreprise)","Back to the automatic name (name, position, company)","Torna al nome automatico (nome, posizione, azienda)"],
  docTitleHint:["Nom du fichier PDF (modifiable). Généré automatiquement : nom, poste, entreprise.","PDF file name (editable). Generated automatically: name, position, company.","Nome del file PDF (modificabile). Generato automaticamente: nome, posizione, azienda."],
  tabJson:["JSON","JSON","JSON"],
  tabJsonTitle:["Modifier le code JSON (les clés sont colorées)","Edit the JSON code (keys are colored)","Modifica il codice JSON (le chiavi sono colorate)"],
  tabForm:["Formulaire","Form","Modulo"],
  tabFormTitle:["Remplir les champs directement, sans JSON","Fill in the fields directly, no JSON","Compila i campi direttamente, senza JSON"],
  foldAll:["Tout replier","Collapse all","Chiudi tutto"],
  unfoldAll:["Tout déplier","Expand all","Apri tutto"],
  headFoldTitle:["Masquer / afficher la barre d'outils","Hide / show the toolbar","Nascondi / mostra la barra strumenti"],
  headPhotoTitle:["Photo du CV","CV photo","Foto del CV"],
  ready:["Prêt","Ready","Pronto"],
  settings:["Réglages","Settings","Impostazioni"],
  livePreview:["Aperçu en direct","Live preview","Anteprima live"],
  category:["Catégorie du poste","Job category","Categoria del lavoro"],
  categoryTitle:["Choisit ce qui est affiché par défaut (GitHub, projets, technologies...)","Chooses what is shown by default (GitHub, projects, technologies...)","Sceglie cosa viene mostrato di default (GitHub, progetti, tecnologie...)"],
  cvLang:["Langue du CV","CV language","Lingua del CV"],
  cvLangHint:["Traduit les titres de section et les libellés. Le contenu que tu écris reste tel quel.","Translates section titles and labels. The content you write stays as is.","Traduce i titoli delle sezioni e le etichette. Il contenuto che scrivi resta com'è."],
  design:["Design","Design","Design"],
  cardColor:["Couleur du CV","CV color","Colore del CV"],
  accent:["Accent","Accent","Accento"],
  accentHint:["Titres de section, dates, puces","Section titles, dates, bullets","Titoli di sezione, date, elenchi puntati"],
  band:["Bandeau","Banner","Banda"],
  bandHint:["Colonne latérale ou en-tête","Sidebar or header","Colonna laterale o intestazione"],
  bandText:["Texte sur le bandeau","Text on the banner","Testo sulla banda"],
  bandTextHint:["À choisir lisible sur le bandeau","Pick a color readable on the banner","Scegli un colore leggibile sulla banda"],
  bg:["Fond de la page","Page background","Sfondo della pagina"],
  linkColor:["Liens","Links","Link"],
  linkColorHint:["Liens de projets","Project links","Link dei progetti"],
  dropHere:["Déposer ici","Drop here","Rilascia qui"],
  cardText:["Couleur des textes","Text color","Colore dei testi"],
  ink:["Titres","Headings","Titoli"],
  inkHint:["Nom, intitulés de poste","Name, job titles","Nome, titoli delle posizioni"],
  body:["Texte courant","Body text","Testo corrente"],
  cardPhoto:["Photo","Photo","Foto"],
  photoNone:["Aucune","None","Nessuna"],
  photoAdd:["Ajouter une photo","Add a photo","Aggiungi una foto"],
  photoUrl:["Lien de la photo (URL)","Photo link (URL)","Link della foto (URL)"],
  photoUrlHint:["Enregistré dans le JSON et les presets ; la photo réapparaît à chaque ouverture","Saved in the JSON and presets; the photo shows again every time you open it","Salvato nel JSON e nei preset; la foto riappare a ogni apertura"],
  del:["Supprimer","Delete","Elimina"],
  shape:["Forme","Shape","Forma"],
  round:["Rond","Round","Rotonda"],
  square:["Carré arrondi","Rounded square","Quadrato arrotondato"],
  side:["Côté de la photo","Photo side","Lato della foto"],
  sideHint:["Gauche ou droite (design Sobre : toujours centrée au-dessus)","Left or right (Minimal design: always centered above)","Sinistra o destra (design Sobrio: sempre centrata sopra)"],
  right:["Droite","Right","Destra"],
  left:["Gauche","Left","Sinistra"],
  avSize:["Taille de la photo","Photo size","Dimensione della foto"],
  avSizeHint:["Agrandit ou réduit le cadre","Enlarges or shrinks the frame","Ingrandisce o riduce il riquadro"],
  avZoom:["Zoom dans le cadre","Zoom inside the frame","Zoom nel riquadro"],
  avZoomHint:["Rapproche le visage sans changer la taille du cadre","Brings the face closer without changing the frame size","Avvicina il volto senza cambiare la dimensione del riquadro"],
  avPos:["Cadrage vertical","Vertical framing","Inquadratura verticale"],
  avPosHint:["Monte ou descend la photo dans le cadre","Moves the photo up or down in the frame","Sposta la foto su o giù nel riquadro"],
  avEdge:["Distance au bord","Distance from edge","Distanza dal bordo"],
  avEdgeHint:["Entre la photo et le bord de la page (Pro, Moderne, Bandeau, Classique)","Between the photo and the page edge (Pro, Modern, Banner, Classic)","Tra la foto e il bordo della pagina (Pro, Moderno, Banda, Classico)"],
  avGap:["Espace photo / texte","Photo / text spacing","Spazio foto / testo"],
  avGapHint:["Distance entre la photo et le nom","Distance between the photo and the name","Distanza tra la foto e il nome"],
  avReset:["↺ Réinitialiser les réglages de la photo","↺ Reset photo settings","↺ Reimposta le impostazioni della foto"],
  photoHint:["La photo importée depuis ton appareil n'est jamais enregistrée (ni dans les presets, ni dans le JSON) et disparaît au rechargement de la page. Un lien (URL) de photo, lui, est conservé dans le JSON et les presets : la photo réapparaît à chaque ouverture. Les deux sont inclus dans le PDF et l'export HTML. Pour le PDF, le site qui héberge l'image doit autoriser son chargement (CORS) ; sinon, importe la photo depuis ton appareil. Le texte du CV reste lisible par les ATS.","A photo imported from your device is never saved (neither in presets nor in the JSON) and disappears when you reload the page. A photo link (URL), on the other hand, is kept in the JSON and presets: the photo shows again every time you open it. Both are included in the PDF and the HTML export. For the PDF, the site hosting the image must allow it to be loaded (CORS); otherwise import the photo from your device. The CV text stays readable by ATS.","La foto caricata dal dispositivo non viene mai salvata (né nei preset né nel JSON) e sparisce se ricarichi la pagina. Un link (URL) alla foto, invece, viene conservato nel JSON e nei preset: la foto riappare a ogni apertura. Entrambe sono incluse nel PDF e nell'export HTML. Per il PDF, il sito che ospita l'immagine deve permetterne il caricamento (CORS); altrimenti carica la foto dal dispositivo. Il testo del CV resta leggibile dagli ATS."],
  cardFont:["Police et mise en page","Font and layout","Carattere e impaginazione"],
  font:["Police","Font","Carattere"],
  fontSize:["Taille du texte","Text size","Dimensione del testo"],
  spacing:["Espacement","Spacing","Spaziatura"],
  margins:["Marges","Margins","Margini"],
  cardSections:["Sections affichées","Visible sections","Sezioni visibili"],
  showUrls:["Afficher l'URL à côté du nom des liens","Show the URL next to link names","Mostra l'URL accanto al nome dei link"],
  showUrlsTitle:["Affiche l'adresse à côté du nom (ex. Portfolio · abib-44.github.io/portfolio), plus lisible pour les ATS","Shows the address next to the name (e.g. Portfolio · abib-44.github.io/portfolio), more readable for ATS","Mostra l'indirizzo accanto al nome (es. Portfolio · abib-44.github.io/portfolio), più leggibile per gli ATS"],
  onePage:["Tout sur 1 page (réduit si besoin, jamais sous 9 px)","Everything on 1 page (shrinks if needed, never below 9 px)","Tutto su 1 pagina (riduce se serve, mai sotto 9 px)"],
  navEdit:["Éditeur","Editor","Editor"],
  navPrev:["Aperçu","Preview","Anteprima"],
  navSet:["Réglages","Settings","Impostazioni"],
  pageOne:["page","page","pagina"],
  pageMany:["pages","pages","pagine"],
  pageEnd:["Fin de page A4","End of A4 page","Fine pagina A4"],
  sectionHidden:["section masquée","section hidden","sezione nascosta"],
  "theme.pdf":["Pro","Pro","Pro"],
  "theme.modern":["Moderne","Modern","Moderno"],
  "theme.sidebar":["Élégant","Elegant","Elegante"],
  "theme.bold":["Bandeau","Banner","Banda"],
  "theme.classic":["Classique","Classic","Classico"],
  "theme.minimal":["Sobre","Minimal","Sobrio"],
  "theme.ats":["ATS · Pur","ATS · Pure","ATS · Puro"],
  "theme.editorial":["ATS · Éditorial","ATS · Editorial","ATS · Editoriale"],
  "theme.compact":["ATS · Compact","ATS · Compact","ATS · Compatto"],
  "pal.0":["Océan","Ocean","Oceano"],
  "pal.1":["Royal","Royal","Reale"],
  "pal.2":["Forêt","Forest","Foresta"],
  "pal.3":["Bordeaux","Burgundy","Bordeaux"],
  "pal.4":["Violet","Violet","Viola"],
  "pal.5":["Or","Gold","Oro"],
  "pal.6":["Mono","Mono","Mono"],
  "pal.7":["Marine","Navy","Marina"],
  "pal.8":["Turquoise","Teal","Turchese"],
  "pal.9":["Émeraude","Emerald","Smeraldo"],
  "pal.10":["Ardoise","Slate","Ardesia"],
  "pal.11":["Orange","Orange","Arancio"],
  "pal.12":["Rose","Pink","Rosa"],
  "pal.13":["Prune","Plum","Prugna"],
  "pal.14":["Cuivre","Copper","Rame"],
  "pal.15":["Ciel","Sky","Cielo"],
  "tpal.0":["Encre","Ink","Inchiostro"],
  "tpal.1":["Noir","Black","Nero"],
  "tpal.2":["Anthracite","Charcoal","Antracite"],
  "cat.info":["Informatique / Tech","IT / Tech","Informatica / Tech"],
  "cat.sante":["Santé / Médical","Health / Medical","Sanità / Medico"],
  "cat.compta":["Comptabilité / Administratif","Accounting / Administrative","Contabilità / Amministrativo"],
  "cat.general":["Autre / Général","Other / General","Altro / Generale"],
  "sec.contact":["Contact","Contact","Contatti"],
  "sec.stats":["Chiffres clés","Key figures","Numeri chiave"],
  "sec.profil":["Profil","Profile","Profilo"],
  "sec.experience":["Expérience","Experience","Esperienza"],
  "sec.tags":["Technologies (postes et projets)","Technologies (jobs and projects)","Tecnologie (ruoli e progetti)"],
  "sec.projets":["Projets","Projects","Progetti"],
  "sec.competences":["Compétences","Skills","Competenze"],
  "sec.formation":["Formation","Education","Formazione"],
  "sec.softskills":["Savoir-être","Soft skills","Soft skill"],
  "sec.liens":["Liens","Links","Link"],
  "sec.certifs":["Certifications","Certifications","Certificazioni"],
  "sec.langues":["Langues","Languages","Lingue"],
  "sec.loisirs":["Loisirs","Hobbies","Hobby"],
  "sec.infos":["Informations complémentaires","Additional information","Altre informazioni"],
  "grp.sections":["Sections","Sections","Sezioni"],
  "grp.contact":["Contact","Contact","Contatti"],
  "grp.header":["En-tête","Header","Intestazione"],
  "grp.links":["Liens (un par un)","Links (one by one)","Link (uno per uno)"],
  "grp.experience":["Expériences","Experiences","Esperienze"],
  "grp.projects":["Projets","Projects","Progetti"],
  "grp.skills":["Compétences","Skills","Competenze"],
  "grp.formation":["Formation","Education","Formazione"],
  "grp.soft":["Savoir-être","Soft skills","Soft skill"],
  "grp.languages":["Langues","Languages","Lingue"],
  "grp.certifications":["Certifications","Certifications","Certificazioni"],
  "grp.interests":["Loisirs","Hobbies","Hobby"],
  "grp.extra":["Informations complémentaires","Additional information","Altre informazioni"],
  "fs.identity":["Identité","Identity","Identità"],
  "fs.contact":["Contact","Contact","Contatti"],
  "fs.profile":["Profil","Profile","Profilo"],
  "fs.stats":["Chiffres clés","Key figures","Numeri chiave"],
  "fs.experience":["Expériences","Experiences","Esperienze"],
  "fs.projects":["Projets","Projects","Progetti"],
  "fs.skills":["Compétences","Skills","Competenze"],
  "fs.formation":["Formation","Education","Formazione"],
  "fs.soft":["Savoir-être","Soft skills","Soft skill"],
  "fs.languages":["Langues","Languages","Lingue"],
  "fs.certifications":["Certifications","Certifications","Certificazioni"],
  "fs.interests":["Loisirs","Hobbies","Hobby"],
  "fs.extra":["Informations complémentaires","Additional information","Altre informazioni"],
  "fs.links":["Liens","Links","Link"],
  "f.role":["Titre / poste","Title / role","Titolo / ruolo"],
  "f.company":["Entreprise visée (nom du PDF)","Target company (PDF name)","Azienda target (nome del PDF)"],
  "f.position":["Poste visé (nom du PDF)","Target position (PDF name)","Posizione target (nome del PDF)"],
  "f.availability":["Disponibilité","Availability","Disponibilità"],
  "f.newContact":["Nouveau champ (ex. Site, Adresse)","New field (e.g. Website, Address)","Nuovo campo (es. Sito, Indirizzo)"],
  "f.add":["+ Ajouter","+ Add","+ Aggiungi"],
  "f.profileText":["Texte de présentation","Introduction text","Testo di presentazione"],
  "f.value":["Valeur","Value","Valore"],
  "f.caption":["Légende","Caption","Didascalia"],
  "f.date":["Date","Date","Data"],
  "f.jobTitle":["Intitulé","Title","Titolo"],
  "f.org":["Entreprise / lieu","Company / place","Azienda / luogo"],
  "f.missions":["Missions (une par ligne)","Tasks (one per line)","Mansioni (una per riga)"],
  "f.tech":["Technologies (séparées par des virgules)","Technologies (comma separated)","Tecnologie (separate da virgole)"],
  "f.projName":["Nom du projet","Project name","Nome del progetto"],
  "f.projPoints":["Points clés (un par ligne)","Key points (one per line)","Punti chiave (uno per riga)"],
  "f.projUrl":["Lien du projet (URL)","Project link (URL)","Link del progetto (URL)"],
  "f.projLinkLabel":["Texte du lien (optionnel)","Link text (optional)","Testo del link (opzionale)"],
  "f.skillCat":["Catégorie","Category","Categoria"],
  "f.detail":["Détail","Detail","Dettaglio"],
  "f.year":["Année","Year","Anno"],
  "f.degree":["Diplôme","Degree","Titolo di studio"],
  "f.school":["École / précision","School / detail","Scuola / dettaglio"],
  "f.quality":["Qualité","Quality","Qualità"],
  "f.language":["Langue","Language","Lingua"],
  "f.level":["Niveau (ex. Natif, B2)","Level (e.g. Native, B2)","Livello (es. Madrelingua, B2)"],
  "f.certTitle":["Certification","Certification","Certificazione"],
  "f.issuer":["Organisme","Issuer","Ente"],
  "f.interest":["Loisir","Hobby","Hobby"],
  "f.extraItem":["Information (ex. Permis B, Mobilité)","Item (e.g. Driving licence, Mobility)","Informazione (es. Patente B, Mobilità)"],
  "f.linkName":["Nom affiché","Display name","Nome visualizzato"],
  "f.linkUrl":["Adresse (URL)","Address (URL)","Indirizzo (URL)"],
  "n.stats":["Chiffre","Figure","Numero"],
  "n.experience":["Expérience","Experience","Esperienza"],
  "n.projects":["Projet","Project","Progetto"],
  "n.skills":["Compétence","Skill","Competenza"],
  "n.formation":["Formation","Education","Formazione"],
  "n.softSkills":["Savoir-être","Soft skill","Soft skill"],
  "n.languages":["Langue","Language","Lingua"],
  "n.certifications":["Certification","Certification","Certificazione"],
  "n.interests":["Loisir","Hobby","Hobby"],
  "n.extra":["Information","Item","Informazione"],
  "n.links":["Lien","Link","Link"],
  "add.stats":["+ Ajouter un chiffre","+ Add a figure","+ Aggiungi un numero"],
  "add.experience":["+ Ajouter une expérience","+ Add an experience","+ Aggiungi un'esperienza"],
  "add.projects":["+ Ajouter un projet","+ Add a project","+ Aggiungi un progetto"],
  "add.skills":["+ Ajouter une compétence","+ Add a skill","+ Aggiungi una competenza"],
  "add.formation":["+ Ajouter une formation","+ Add an education entry","+ Aggiungi una formazione"],
  "add.softSkills":["+ Ajouter un savoir-être","+ Add a soft skill","+ Aggiungi una soft skill"],
  "add.languages":["+ Ajouter une langue","+ Add a language","+ Aggiungi una lingua"],
  "add.certifications":["+ Ajouter une certification","+ Add a certification","+ Aggiungi una certificazione"],
  "add.interests":["+ Ajouter un loisir","+ Add a hobby","+ Aggiungi un hobby"],
  "add.extra":["+ Ajouter une information","+ Add an item","+ Aggiungi un'informazione"],
  "add.links":["+ Ajouter un lien","+ Add a link","+ Aggiungi un link"],
  "st.theme":["✅ Design : {n}","✅ Design: {n}","✅ Design: {n}"],
  "st.preset":["✅ Modèle : {n}","✅ Template: {n}","✅ Modello: {n}"],
  "st.presetReload":["Modèle rechargé","Template reloaded","Modello ricaricato"],
  "st.category":["✅ Catégorie : {n} (affichage par défaut appliqué)","✅ Category: {n} (default display applied)","✅ Categoria: {n} (visualizzazione predefinita applicata)"],
  "st.photoAdded":["✅ Photo ajoutée","✅ Photo added","✅ Foto aggiunta"],
  "st.photoRemoved":["Photo supprimée","Photo removed","Foto rimossa"],
  "st.photoReset":["Réglages de la photo réinitialisés","Photo settings reset","Impostazioni della foto reimpostate"],
  "st.updated":["✅ Mise à jour","✅ Updated","✅ Aggiornato"],
  "st.jsonError":["❌ Erreur JSON : {m}","❌ JSON error: {m}","❌ Errore JSON: {m}"],
  "st.htmlCopied":["✅ HTML copié","✅ HTML copied","✅ HTML copiato"],
  "st.htmlDownloaded":["✅ HTML téléchargé","✅ HTML downloaded","✅ HTML scaricato"],
  "st.print":["Choisis « Enregistrer au format PDF » dans la fenêtre d'impression","Choose “Save as PDF” in the print dialog","Scegli «Salva come PDF» nella finestra di stampa"],
  "st.pdfBuilding":["Création du PDF…","Creating the PDF…","Creazione del PDF…"],
  "st.pdfReady":["✅ PDF prêt : {n} ({p})","✅ PDF ready: {n} ({p})","✅ PDF pronto: {n} ({p})"],
  "st.pdfFail":["Impossible de créer le PDF","Could not create the PDF","Impossibile creare il PDF"],
  "st.pdfVerified":["✅ PDF prêt : {n} ({p}) · texte vérifié : {w} mots, ordre de lecture {o} %","✅ PDF ready: {n} ({p}) · text verified: {w} words, reading order {o}%","✅ PDF pronto: {n} ({p}) · testo verificato: {w} parole, ordine di lettura {o}%"],
  "st.pdfVerifyWarn":["⚠️ PDF créé, mais le texte est altéré : {n} mots perdus ({l}), ordre de lecture {o} %. Utilise Imprimer pour un PDF vectoriel.","⚠️ PDF created, but the text is altered: {n} words lost ({l}), reading order {o}%. Use Print for a vector PDF.","⚠️ PDF creato, ma il testo è alterato: {n} parole perse ({l}), ordine di lettura {o}%. Usa Stampa per un PDF vettoriale."],
  "st.pdfVerifyOff":["✅ PDF prêt : {n} ({p}) · vérification du texte indisponible","✅ PDF ready: {n} ({p}) · text verification unavailable","✅ PDF pronto: {n} ({p}) · verifica del testo non disponibile"],
  "st.pdfLibs":["Librairies PDF non chargées : vérifie ta connexion et recharge la page.","PDF libraries not loaded: check your connection and reload the page.","Librerie PDF non caricate: controlla la connessione e ricarica la pagina."],
  "st.pdfPhotoFail":["⚠️ La photo du lien n'a pas pu être incluse dans le PDF (le site la bloque). Importe-la depuis ton appareil.","⚠️ The linked photo could not be included in the PDF (the site blocks it). Import it from your device.","⚠️ La foto del link non è stata inclusa nel PDF (il sito la blocca). Caricala dal dispositivo."],
  "st.tagsShown":["✅ Les technologies sont réaffichées","✅ Technologies are shown again","✅ Le tecnologie sono di nuovo visibili"],
  "st.sectionShown":["✅ La section est réaffichée, car tu as coché un de ses éléments","✅ The section is shown again because you ticked one of its items","✅ La sezione è di nuovo visibile perché hai spuntato uno dei suoi elementi"],
  "err.imageType":["❌ Choisis un fichier image (JPG, PNG, WebP)","❌ Choose an image file (JPG, PNG, WebP)","❌ Scegli un file immagine (JPG, PNG, WebP)"],
  "err.readFile":["❌ Impossible de lire ce fichier","❌ Cannot read this file","❌ Impossibile leggere questo file"],
  "err.badImage":["❌ Image illisible","❌ Unreadable image","❌ Immagine illeggibile"],
  "err.contactName":["Écris d'abord le nom du champ","Write the field name first","Scrivi prima il nome del campo"],
  "err.contactExists":["Ce champ existe déjà","This field already exists","Questo campo esiste già"],
  "err.notObject":["Le JSON doit être un objet { ... }","The JSON must be an object { ... }","Il JSON deve essere un oggetto { ... }"],
  "jerr.title":["Erreur JSON","JSON error","Errore JSON"],
  "jerr.line":["ligne {l}, colonne {c}","line {l}, column {c}","riga {l}, colonna {c}"],
  "jerr.go":["Aller à l'erreur","Go to error","Vai all'errore"],
  "jerr.trailing":["Virgule en trop à la fin de cette ligne, avant } ou ] : supprime-la.","Trailing comma at the end of this line, before } or ]: remove it.","Virgola di troppo alla fine di questa riga, prima di } o ]: eliminala."],
  "jerr.hint":["L'aperçu garde la dernière version valide.","The preview keeps the last valid version.","L'anteprima mantiene l'ultima versione valida."],
  undo:["Annuler (Ctrl+Z)","Undo (Ctrl+Z)","Annulla (Ctrl+Z)"],
  redo:["Rétablir (Ctrl+Y)","Redo (Ctrl+Y)","Ripristina (Ctrl+Y)"],
  personal:["Gestion des presets","Manage presets","Gestione preset"],
  saveNamePh:["Nom du preset","Preset name","Nome del preset"],
  saveNew:["Enregistrer le CV actuel","Save current CV","Salva il CV attuale"],
  savedHint:["Enregistrés dans ce navigateur (localStorage). La photo importée n'est jamais enregistrée ; seul un lien de photo l'est.","Stored in this browser (localStorage). An imported photo is never saved; only a photo link is.","Salvati in questo browser (localStorage). La foto caricata non viene mai salvata; solo un link alla foto lo è."],
  savedEmpty:["Aucun preset pour l'instant.","No presets yet.","Nessun preset per ora."],
  load:["Charger","Load","Carica"],
  rename:["Renommer","Rename","Rinomina"],
  confirm:["Valider","Confirm","Conferma"],
  cancel:["Annuler","Cancel","Annulla"],
  selectAll:["Tout sélectionner","Select all","Seleziona tutto"],
  delSelected:["Supprimer la sélection ({n})","Delete selected ({n})","Elimina selezionati ({n})"],
  delManyConfirm:["Supprimer {n} élément(s) ?","Delete {n} item(s)?","Eliminare {n} elemento/i?"],
  builtinBadge:["Modèle d'origine","Original template","Modello originale"],
  exportSaved:["Exporter (JSON)","Export (JSON)","Esporta (JSON)"],
  importSaved:["Importer (JSON)","Import (JSON)","Importa (JSON)"],
  "st.renamed":["✅ Renommé : {n}","✅ Renamed: {n}","✅ Rinominato: {n}"],
  "st.imported":["✅ {n} preset importé(s)","✅ {n} preset imported","✅ {n} preset importati"],
  "err.nameUsed":["❌ Ce nom existe déjà","❌ This name is already used","❌ Questo nome esiste già"],
  "err.nameEmpty":["❌ Le nom ne peut pas être vide","❌ The name cannot be empty","❌ Il nome non può essere vuoto"],
  "err.importBad":["❌ Fichier invalide","❌ Invalid file","❌ File non valido"],
  delConfirm:["Supprimer « {n} » ?","Delete “{n}”?","Eliminare «{n}»?"],
  docLetter:["Lettre de motivation","Cover letter","Lettera di motivazione"],
  cardLetterDesign:["Design de la lettre","Letter design","Design della lettera"],
  "ltd.classic":["Classique","Classic","Classico"],
  "ltd.modern":["Moderne","Modern","Moderno"],
  "ltd.elegant":["Élégant","Elegant","Elegante"],
  "ltd.minimal":["Sobre","Minimal","Sobrio"],
  okTitle:["Valider ce champ","Confirm this field","Conferma questo campo"],
  "st.fieldSaved":["✅ Champ validé et enregistré","✅ Field confirmed and saved","✅ Campo confermato e salvato"],
  "st.saved":["✅ Enregistré : {n}","✅ Saved: {n}","✅ Salvato: {n}"],
  "st.deleted":["Supprimé","Deleted","Eliminato"],
  "err.quota":["❌ Stockage local plein","❌ Local storage full","❌ Archivio locale pieno"],
  "fs.order":["Ordre des sections","Section order","Ordine delle sezioni"],
  "f.orderHint":["Glisse les sections (n'importe où sur la ligne) pour changer l'ordre, ou directement dans l'aperçu. Avec les designs Élégant et Moderne, l'ordre s'applique dans chaque colonne.","Drag the sections (anywhere on the row) to change the order, or directly in the preview. With the Elegant and Modern designs, the order applies within each column.","Trascina le sezioni (in qualsiasi punto della riga) per cambiare l'ordine, oppure direttamente nell'anteprima. Con i design Elegante e Moderno, l'ordine vale all'interno di ogni colonna."],
  "fs.letter":["Lettre de motivation","Cover letter","Lettera di motivazione"],
  "f.l.recipient":["Destinataire","Recipient","Destinatario"],
  "f.l.company":["Entreprise (vide = entreprise visée)","Company (empty = target company)","Azienda (vuota = azienda target)"],
  "f.l.address":["Adresse","Address","Indirizzo"],
  "f.l.city":["Ville (vide = ville du CV)","City (empty = CV city)","Città (vuota = città del CV)"],
  "f.l.date":["Date (vide = aujourd'hui)","Date (empty = today)","Data (vuota = oggi)"],
  "f.l.subject":["Objet","Subject","Oggetto"],
  "f.l.greeting":["Formule d'appel (vide = par défaut)","Greeting (empty = default)","Saluto iniziale (vuoto = predefinito)"],
  "f.l.body":["Corps de la lettre (ligne vide = nouveau paragraphe)","Letter body (blank line = new paragraph)","Corpo della lettera (riga vuota = nuovo paragrafo)"],
  "f.l.closing":["Formule de politesse (vide = par défaut)","Closing (empty = default)","Chiusura (vuota = predefinita)"],
  "f.l.enclosure":["Pièce jointe (vide = aucune)","Enclosure (empty = none)","Allegato (vuoto = nessuno)"],
  "f.l.signature":["Signature (vide = ton nom)","Signature (empty = your name)","Firma (vuota = il tuo nome)"],
  "fg.recipient":["Destinataire","Recipient","Destinatario"],
  "fg.content":["Contenu","Content","Contenuto"],
  "fg.closing":["Conclusion","Closing","Conclusione"],
  cardAts:["Contrôles ATS et qualité","ATS and quality checks","Controlli ATS e qualità"],
  atsJobLabel:["Texte de l'offre d'emploi (colle-le ici)","Job posting text (paste it here)","Testo dell'offerta (incollalo qui)"],
  atsJobHint:["Analyse locale, sans IA : montre quels termes de l'offre apparaissent dans ton CV (sections visibles). Elle mesure la présence, pas la qualité : n'en fais pas un score à maximiser.","Local analysis, no AI: shows which terms of the posting appear in your CV (visible sections). It measures presence, not quality: don't treat it as a score to maximize.","Analisi locale, senza IA: mostra quali termini dell'offerta compaiono nel CV (sezioni visibili). Misura la presenza, non la qualità: non trattarla come un punteggio da massimizzare."],
  atsKwEmpty:["Colle une offre pour comparer les mots-clés.","Paste a posting to compare keywords.","Incolla un'offerta per confrontare le parole chiave."],
  atsKwSummary:["{f} termes sur {n} de l'offre présents dans le CV","{f} of {n} posting terms present in the CV","{f} termini su {n} dell'offerta presenti nel CV"],
  atsMissing:["Absents du CV ({n})","Missing from the CV ({n})","Assenti dal CV ({n})"],
  atsFound:["Présents ({n})","Present ({n})","Presenti ({n})"],
  "ats.layoutOk":["Mise en page : une colonne, généralement bien lue par les ATS","Layout: single column, generally read well by ATS","Layout: colonna singola, in genere letto bene dagli ATS"],
  "ats.layoutAts":["Design conçu pour les ATS : une colonne, sans décoration","ATS-oriented design: single column, no decoration","Design pensato per gli ATS: colonna singola, senza decorazioni"],
  "ats.layoutWarn":["Design à deux colonnes : certains parseurs ATS lisent mal l'ordre du texte. Pour les candidatures en ligne, préfère un design marqué ATS.","Two-column design: some ATS parsers misread the text order. For online applications, prefer an ATS-marked design.","Design a due colonne: alcuni parser ATS leggono male l'ordine del testo. Per le candidature online preferisci un design marcato ATS."],
  "ats.contrastOk":["Contraste des couleurs suffisant","Color contrast is sufficient","Contrasto dei colori sufficiente"],
  "ats.contrastBad":["Contraste insuffisant : {l}","Insufficient contrast: {l}","Contrasto insufficiente: {l}"],
  "ctr.body":["texte courant / fond","body text / background","testo corrente / sfondo"],
  "ctr.ink":["titres / fond","headings / background","titoli / sfondo"],
  "ctr.accent":["accent / fond","accent / background","accento / sfondo"],
  "ctr.band":["texte / bandeau","text / banner","testo / banda"],
  "ctr.accentBand":["accent / bandeau","accent / banner","accento / banda"],
  "ats.sizeOk":["Taille du texte lisible : {px} px","Readable text size: {px} px","Dimensione del testo leggibile: {px} px"],
  "ats.sizeWarn":["Texte petit : {px} px. Vise {m} px ou plus.","Small text: {px} px. Aim for {m} px or more.","Testo piccolo: {px} px. Punta a {m} px o più."],
  "ats.sizeBad":["Texte trop petit : {px} px (minimum conseillé {m} px). Réduis le contenu ou augmente la taille du texte.","Text too small: {px} px (recommended minimum {m} px). Trim the content or raise the text size.","Testo troppo piccolo: {px} px (minimo consigliato {m} px). Riduci il contenuto o aumenta la dimensione del testo."],
  "ats.pagesWarn":["Le CV fait {n} pages : vise 1 à 2 pages.","The CV is {n} pages long: aim for 1 to 2 pages.","Il CV è di {n} pagine: punta a 1-2 pagine."],
  "ats.contactBad":["Coordonnées incomplètes : email ou téléphone manquant (ou masqué).","Incomplete contact details: email or phone missing (or hidden).","Contatti incompleti: email o telefono mancanti (o nascosti)."],
  "ats.placeholder":["Texte provisoire à remplacer : {l}","Placeholder text to replace: {l}","Testo segnaposto da sostituire: {l}"],
  "ats.photoAts":["Photo avec un design ATS : inutile pour les parseurs et déconseillée dans certains pays.","Photo with an ATS design: useless for parsers and discouraged in some countries.","Foto con un design ATS: inutile per i parser e sconsigliata in alcuni paesi."],
  "ats.profileLong":["Profil long ({n} caractères) : 400 à 600 sont plus efficaces.","Long profile ({n} characters): 400 to 600 work better.","Profilo lungo ({n} caratteri): 400-600 funzionano meglio."]
};
const I18N = Object.fromEntries(LANGS.map((l,i)=>[l,Object.fromEntries(Object.entries(DICT).map(([k,v])=>[k,v[i]]))]));

const CV_LABELS = {
  fr:{contact:"Contact",links:"Liens",profile:"Profil",experience:"Expérience",projects:"Projets",skills:"Compétences",education:"Formation",soft:"Savoir-être",languages:"Langues",certifications:"Certifications",interests:"Loisirs",extra:"Informations complémentaires",city:"Ville",phone:"Téléphone",email:"Email",viewProject:"Voir le projet",title:"CV",ltDoc:"Lettre de motivation",ltSubject:"Objet",ltGreeting:"Madame, Monsieur,",ltClosing:"Je vous prie d'agréer, Madame, Monsieur, l'expression de mes salutations distinguées.",ltEnclosure:"P.J.",ltDate:(c,d)=>c?`À ${c}, le ${d}`:`Le ${d}`,loc:"fr-FR"},
  en:{contact:"Contact",links:"Links",profile:"Profile",experience:"Experience",projects:"Projects",skills:"Skills",education:"Education",soft:"Soft skills",languages:"Languages",certifications:"Certifications",interests:"Hobbies",extra:"Additional information",city:"City",phone:"Phone",email:"Email",viewProject:"View the project",title:"Resume",ltDoc:"Cover letter",ltSubject:"Subject",ltGreeting:"Dear Sir or Madam,",ltClosing:"Yours faithfully,",ltEnclosure:"Encl.",ltDate:(c,d)=>c?`${c}, ${d}`:d,loc:"en-GB"},
  it:{contact:"Contatti",links:"Link",profile:"Profilo",experience:"Esperienza",projects:"Progetti",skills:"Competenze",education:"Formazione",soft:"Soft skill",languages:"Lingue",certifications:"Certificazioni",interests:"Hobby",extra:"Altre informazioni",city:"Città",phone:"Telefono",email:"Email",viewProject:"Vedi il progetto",title:"CV",ltDoc:"Lettera di motivazione",ltSubject:"Oggetto",ltGreeting:"Gentile Responsabile,",ltClosing:"Distinti saluti,",ltEnclosure:"All.",ltDate:(c,d)=>c?`${c}, ${d}`:d,loc:"it-IT"}
};

const LETTER_TPL = {
  fr:{recipient:"À l'attention du Service des Ressources Humaines",company:"",address:"",city:"",date:"",subject:"Candidature – [Poste]",greeting:"",body:"Passionné par l'informatique, je vous adresse ma candidature pour le poste de [Poste] au sein de votre entreprise. Votre offre correspond à mon parcours et au projet professionnel que je construis.\n\nAu fil de mes expériences, j'ai appris à analyser un problème, à le résoudre et à documenter ma démarche, tout en restant à l'écoute des utilisateurs. Ces qualités me permettront de contribuer rapidement à vos équipes.\n\nJe serais heureux de vous exposer ma motivation lors d'un entretien et reste à votre disposition pour toute information complémentaire.",closing:"",signature:""},
  en:{recipient:"For the attention of the Human Resources Department",company:"",address:"",city:"",date:"",subject:"Application – [Position]",greeting:"",body:"I am writing to apply for the [Position] role at your company. Your offer matches my background and the career path I am building.\n\nThrough my experience I have learned to analyse a problem, solve it and document my approach while listening to users. These qualities will allow me to contribute quickly to your teams.\n\nI would be glad to explain my motivation in an interview and remain available for any further information.",closing:"",signature:""},
  it:{recipient:"Alla cortese attenzione dell'Ufficio Risorse Umane",company:"",address:"",city:"",date:"",subject:"Candidatura – [Posizione]",greeting:"",body:"Appassionato di informatica, desidero candidarmi per la posizione di [Posizione] presso la vostra azienda. La vostra offerta corrisponde al mio percorso e al progetto professionale che sto costruendo.\n\nNelle mie esperienze ho imparato ad analizzare un problema, a risolverlo e a documentare il lavoro svolto, ascoltando sempre gli utenti. Queste qualità mi permetteranno di contribuire rapidamente ai vostri team.\n\nSarei lieto di illustrare la mia motivazione in un colloquio e resto a disposizione per qualsiasi informazione.",closing:"",signature:""}
};

let uiLang = "fr";
try{ const saved=localStorage.getItem("ui-lang"); if(I18N[saved]) uiLang=saved; }catch(e){}
const t = (k,v) => {
  let s = (I18N[uiLang] && I18N[uiLang][k]) ?? I18N.fr[k] ?? k;
  if(v) Object.keys(v).forEach(x=>{ s=s.split("{"+x+"}").join(v[x]); });
  return s;
};

const PRESETS = {
  elivie: { label:"ELIVIE · Support médical", data:{
    theme:"pdf", category:"sante", lang:"fr", company:"ELIVIE", position:"Support technique", accent:"#2563eb", onePage:true, role:"Support technique · Environnement médical · Qualité de service", availability:"", avatarUrl:"",
    contact:{location:"Lyon",phone:"06 52 68 72 55",email:"elh.benaboud@gmail.com"},
    links:[{label:"LinkedIn",url:"https://www.linkedin.com/in/el-habib-benaboud/?isSelfProfile=true"},{label:"GitHub (Abib-44)",url:"https://github.com/Abib-44"},{label:"GitHub (Abib-dev)",url:"https://github.com/Abib-dev"},{label:"Portfolio",url:"https://abib-44.github.io/portfolio/"}],
    stats:[{value:"6 mois",label:"Stage en hôpital privé"},{value:"20 % +",label:"Objectifs dépassés"}],
    profile:"Professionnel informatique ayant effectué un stage de six mois en hôpital privé, où j'ai accompagné les patients, écouté leurs besoins et participé à la gestion de leurs données. Rigoureux, organisé et à l'écoute, je souhaite mettre mes compétences techniques et relationnelles au service d'ELIVIE et contribuer à la qualité de l'accompagnement des patients.",
    experience:[
      {date:"6 mois",title:"Stagiaire en milieu hospitalier privé",org:"Hôpital privé",bullets:["Écoute et accompagnement des patients selon leurs besoins.","Participation à la gestion des données liées à leur situation.","Attention portée à la confidentialité et à la fiabilité des informations."]},
      {date:"2025 – 2026",title:"Technicien support technique",org:"Entreprise cloud, Lyon",bullets:["Échanges avec les utilisateurs pour comprendre leurs demandes et contribuer à leur résolution.","Diagnostic et résolution de problèmes techniques.","Suivi des systèmes et des données en production.","Documentation des interventions et amélioration des procédures.","Dépassement des objectifs fixés d'au moins 20 %."]},
      {date:"2026",title:"Administrateur système bénévole",org:"Association à but non lucratif",bullets:["Administration et suivi des systèmes informatiques de l'association à titre bénévole.","Maintenance du serveur et résolution de problèmes techniques.","Automatisation de certaines tâches pour faciliter les activités de l'association."]}
    ],
    projects:[
      {name:"Server Monitoring",date:"",bullets:["Surveillance du fonctionnement des systèmes informatiques."],tags:[],url:"",linkLabel:""},
      {name:"Gestion de données",date:"",bullets:["Organisation et traitement de données avec des outils informatiques."],tags:[],url:"",linkLabel:""}
    ],
    skills:[{name:"Support technique",value:"Écoute, diagnostic, résolution de problèmes et suivi des demandes"},{name:"Organisation",value:"Rigueur, autonomie, suivi des activités et respect des procédures"},{name:"Environnement informatique",value:"Support systèmes, serveurs et gestion de données"},{name:"Relationnel",value:"Écoute des patients, sens du service et travail en équipe"}],
    formation:[{year:"",title:"Formation en informatique",school:"Développement web et bases de données"},{year:"",title:"Baccalauréat scientifique",school:""}],
    softSkills:["Écoute et empathie","Organisation","Rigueur","Autonomie","Sens des responsabilités","Esprit d'équipe"],
    languages:[],certifications:[],interests:[],extra:[]
  }},
  forsee: { label:"Forsee Power · Technicien IT", data:{
    theme:"pdf", category:"info", lang:"fr", company:"Forsee Power", position:"Alternance Technicien Informatique", accent:"#1d5c63", onePage:true, role:"Alternance Technicien Informatique · Support utilisateurs · Linux · Systèmes", availability:"", avatarUrl:"",
    contact:{location:"Lyon",phone:"06 52 68 72 55",email:"elh.benaboud@gmail.com"},
    links:[{label:"LinkedIn",url:"https://linkedin.com/in/el-habib-benaboud-data"},{label:"GitHub (Abib-44)",url:"https://github.com/Abib-44"},{label:"GitHub (Abib-dev)",url:"https://github.com/Abib-dev"},{label:"Portfolio",url:"https://abib-44.github.io/portfolio/"}],
    stats:[{value:"50+",label:"projets backend et data publiés sur GitHub"},{value:"4",label:"expériences techniques : stage, open source, bénévolat, entreprise"},{value:"Prod",label:"serveurs, datacenters et bases de données en production"}],
    profile:"Technicien et développeur backend ayant exploité des serveurs Linux, des datacenters et des bases de données en production, en contact direct avec les utilisateurs pour traiter leurs demandes. Je remonte de l'API à la base de données pour isoler la cause d'un incident, je le résous, puis je documente la solution. Je recherche une alternance de technicien informatique chez Forsee Power pour renforcer le support utilisateurs, la gestion de parc et les réseaux, en interface entre les utilisateurs et les équipes techniques.",
    experience:[
      {date:"2025 – 2026",title:"Développeur backend et DevOps",org:"Entreprise cloud, Lyon",tags:["Python","API REST","SQL","Docker","GitLab CI/CD","Linux"],bullets:["Échanges directs avec les utilisateurs pour comprendre et traiter leurs demandes.","Diagnostic et correction d'anomalies, de l'API jusqu'à la base de données.","Exploitation de serveurs en datacenter et de bases de données en production.","Automatisation des tests et du déploiement via CI/CD (Docker, GitLab).","Conception et maintenance d'APIs REST, requêtes SQL optimisées.","Documentation technique à destination de l'équipe."]},
      {date:"2026",title:"Bénévole développeur et administrateur système",org:"Fondation à but non lucratif",tags:["Python","PHP","Laravel","Linux"],bullets:["Administration et supervision du serveur de la fondation.","Scripts Python pour automatiser des tâches internes.","Création de leur site web avec PHP / Laravel."]},
      {date:"2024 – 2025",title:"Contributeur open source full-stack",org:"",bullets:["Travail en équipe sur des projets partagés : revues de code, refactoring, amélioration continue."]},
      {date:"2024",title:"Stagiaire développeur full-stack",org:"",tags:["PHP","MySQL","HTML","CSS"],bullets:["Développement d'un site PHP / MySQL en équipe, puis mise en production sur serveur distant."]}
    ],
    projects:[
      {name:"Server-Monitoring",date:"",bullets:["Suivi système en Bash et génération de logs pour l'analyse d'incidents."],tags:["Bash","Linux"],url:"",linkLabel:""},
      {name:"FastAPI + PostgreSQL",date:"",bullets:["Backend REST conteneurisé et modulaire."],tags:["Python","FastAPI","PostgreSQL","Docker"],url:"",linkLabel:""},
      {name:"Airflow",date:"",bullets:["Orchestration de workflows ETL avec PostgreSQL et pgAdmin, sous Docker."],tags:["Airflow","PostgreSQL","pgAdmin","Docker"],url:"",linkLabel:""},
      {name:"Pipeline CSV",date:"",bullets:["Import, nettoyage et transformation automatisés avec Python et Pandas, chargement dans SQLite."],tags:["Python","Pandas","SQLite"],url:"",linkLabel:""}
    ],
    skills:[{name:"Support utilisateurs",value:"Prise en charge des demandes, diagnostic, résolution, suivi, documentation"},{name:"Systèmes",value:"Linux, serveurs, datacenter, supervision, analyse de logs, Bash"},{name:"Automatisation",value:"GitLab CI/CD, Docker, Python, tests automatisés"},{name:"Bases de données",value:"PostgreSQL, MySQL, SQLite, optimisation de requêtes"},{name:"Outils",value:"Git, GitLab, Airflow, MinIO, Amazon S3"}],
    formation:[{year:"",title:"Master Data Engineering",school:"École de data, Lyon"},{year:"",title:"Baccalauréat scientifique",school:"puis formation full-stack"}],
    softSkills:["Sens du service","Rigueur","Pédagogie","Capacité d'analyse","Esprit d'équipe","Communication claire"],
    languages:[],certifications:[],interests:[],extra:[]
  }}
};

const $ = id => document.getElementById(id);
const clone = o => JSON.parse(JSON.stringify(o));
const esc = v => String(v ?? "").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;");
const has = v => typeof v === "string" && v.trim().length > 0;
const arr = v => Array.isArray(v) ? v : [];
function lite(d){ const c=clone(d); if(typeof c.avatarUrl==="string"&&/^data:/i.test(c.avatarUrl)) c.avatarUrl=""; return c; }
const SCHEMA_TOP = {theme:"pdf",category:"info",lang:"fr",company:"",position:"",accent:null,onePage:true,role:"",availability:"",avatarUrl:"",contact:{location:"",phone:"",email:""},links:[],stats:[],profile:"",experience:[],projects:[],skills:[],formation:[],softSkills:[],languages:[],certifications:[],interests:[],extra:[],hide:[]};
const SCHEMA_ITEM = {
  links:{label:"",url:""},
  stats:{value:"",label:""},
  experience:{date:"",title:"",org:"",bullets:[],tags:[]},
  projects:{name:"",date:"",bullets:[],tags:[],url:"",linkLabel:""},
  skills:{name:"",value:""},
  formation:{year:"",title:"",school:""},
  languages:{name:"",level:""},
  certifications:{year:"",title:"",issuer:""}
};
function fillKeys(o,tpl){
  const r={};
  Object.keys(tpl).forEach(k=>{ r[k]=(k in o)?o[k]:JSON.parse(JSON.stringify(tpl[k])); });
  Object.keys(o).forEach(k=>{ if(!(k in r)) r[k]=o[k]; });
  return r;
}
function ensureSchema(d){
  if(!d||typeof d!=="object"||Array.isArray(d)) return d;
  const top=Object.assign({},SCHEMA_TOP);
  top.accent=(THEMES[d.theme]||THEMES.pdf).accent;
  const r=fillKeys(d,top);
  Object.keys(SCHEMA_ITEM).forEach(k=>{
    if(Array.isArray(r[k])) r[k]=r[k].map(x=>(x&&typeof x==="object"&&!Array.isArray(x))?fillKeys(x,SCHEMA_ITEM[k]):x);
  });
  return r;
}
let docMode = "cv";
let pdfScope = "cv";
try{ const s=localStorage.getItem("pdf-scope"); if(["cv","both","letter"].includes(s)) pdfScope=s; }catch(e){}
const scopeMode = () => pdfScope==="letter" ? "letter" : "cv";
function withMode(mode,fn){ const previous=docMode; docMode=mode; try{ return fn(); }finally{ docMode=previous; } }
async function withModeAsync(mode,fn){ const previous=docMode; docMode=mode; try{ return await fn(); }finally{ docMode=previous; } }
let currentData = clone(PRESETS.elivie.data), currentPreset = "elivie";
applyCategory(currentData, currentData.category);
try{
  const a=JSON.parse(localStorage.getItem("cv-autosave")||"null");
  if(a&&a.d&&typeof a.d==="object"&&!Array.isArray(a.d)){currentData=lite(a.d);if(PRESETS[a.p]||String(a.p).startsWith("u:"))currentPreset=a.p}
}catch(e){}

const SK = "cv-saved";
const getSaved = () => { try{ const a=JSON.parse(localStorage.getItem(SK)||"[]"); return Array.isArray(a)?a:[]; }catch(e){ return []; } };
const putSaved = a => { try{ localStorage.setItem(SK,JSON.stringify(a)); return true; }catch(e){ showToast(t("err.quota"),4000); return false; } };
const HIDDEN_KEY = "cv-hidden-presets";
const getHidden = () => { try{ const a=JSON.parse(localStorage.getItem(HIDDEN_KEY)||"[]"); return Array.isArray(a)?a:[]; }catch(e){ return []; } };
const putHidden = a => { try{ localStorage.setItem(HIDDEN_KEY,JSON.stringify(a)); return true; }catch(e){ showToast(t("err.quota"),4000); return false; } };
const builtinKeys = () => Object.keys(PRESETS).slice(0,MAX_PRESETS).filter(k=>!getHidden().includes(k));
const allKeys = () => [...builtinKeys(), ...getSaved().map(x=>"u:"+x.id)];
const presetLabel = k => PRESETS[k] ? PRESETS[k].label : ((getSaved().find(x=>"u:"+x.id===k)||{}).name || k);
function loadPreset(k){
  let src = PRESETS[k] && PRESETS[k].data, builtin = !!src;
  if(!src && String(k).startsWith("u:")){ const x=getSaved().find(v=>"u:"+v.id===k); if(x) src=x.data; }
  if(!src){ k="elivie"; src=PRESETS.elivie.data; builtin=true; }
  currentPreset=k; currentData=lite(src);
  if(builtin) applyCategory(currentData,currentData.category);
}
function buildPresetSel(){
  const s=$("presetSel"); s.innerHTML="";
  builtinKeys().forEach(k=>{const o=document.createElement("option");o.value=k;o.textContent=PRESETS[k].label;s.appendChild(o)});
  const sv=getSaved();
  if(sv.length){const g=document.createElement("optgroup");g.label=t("personal");sv.forEach(x=>{const o=document.createElement("option");o.value="u:"+x.id;o.textContent=x.name;g.appendChild(o)});s.appendChild(g)}
  if([...s.options].some(o=>o.value===currentPreset)) s.value=currentPreset;
}

const hid = (d,k) => arr(d.hide).includes(k);
const show = (d,k) => !hid(d,k);
const vis = (d,p,l) => arr(l).map((x,i)=>[x,i]).filter(([,i])=>!hid(d,p+i)).map(([x])=>x);
const ST = () => (currentData.style = currentData.style || {});

try{localStorage.removeItem("cv-data")}catch(e){}

const mix = (hex,k) => { const n=parseInt(hex.slice(1),16); return "#"+[n>>16,(n>>8)&255,n&255].map(v=>Math.round(255+(v-255)*k).toString(16).padStart(2,"0")).join(""); };
const themeOf = d => THEMES[d.theme] ? d.theme : "pdf";
const accentOf = d => /^#[0-9a-f]{6}$/i.test(d.accent||"") ? d.accent : THEMES[themeOf(d)].accent;
const styleOf = d => Object.assign({}, STYLE_DEF, (docMode==="letter"?{}:THEME_STYLE[themeOf(d)])||{}, d.style||{});
const cvLang = d => CV_LABELS[d.lang] ? d.lang : "fr";
const Lc = d => CV_LABELS[cvLang(d)];
const avkOf = d => { const v=Number(d.avatarSize); return (isFinite(v)&&v>0) ? Math.max(.5,Math.min(2.5,v/100)) : 1; };
const zoomOf = d => { const v=Number(d.avatarZoom); return (isFinite(v)&&v>=100) ? Math.min(300,v) : 100; };
const numOr = (v,def) => { if(v===undefined||v===null||v==='')return def; const n=Number(v); return isFinite(n)?n:def; };
const avCls = d => d.avatarSide==="left"?" av-left":d.avatarSide==="right"?" av-right":"";
const pageCls = d => " t-"+themeOf(d)+avCls(d);
const LETTER_DESIGNS = ["classic","modern","elegant","minimal"];
const letterDesignOf = d => LETTER_DESIGNS.includes(d.letterDesign) ? d.letterDesign : "classic";
const letterCls = d => " lt-doc lt-"+letterDesignOf(d);
const clsOf = d => docMode==="letter" ? letterCls(d) : pageCls(d);
const orderKeys = (d,keys) => { const o=arr(d.order).filter(k=>keys.includes(k)); return [...o,...keys.filter(k=>!o.includes(k))]; };
const byOrder = (d,m) => orderKeys(d,Object.keys(m)).map(k=>m[k]).join("");
function vars(d){
  const s = styleOf(d), a = accentOf(d);
  return `--accent:${a};--accent-light:${mix(a,.5)};--tint:${mix(a,.08)};--rule:${mix(a,.28)};--ink:${s.ink};--soft:${s.text};--band:${s.band};--band-text:${s.bandText};--bg:${s.bg};--link:${s.link};--font:${FONTS[s.font]||FONTS.Inter};--fs:${s.size};--sp:${s.space};--pad:${s.margin}mm;--avk:${avkOf(d)};${numOr(d.avatarEdge,null)!==null?`--ave:${numOr(d.avatarEdge,0)-s.margin}mm;`:""}${numOr(d.avatarGap,null)!==null?`--avg:${numOr(d.avatarGap,3)}mm;`:""}`;
}
function faviconUrl(a){
  const svg = `<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 64'><rect width='64' height='64' rx='14' fill='${a}'/><rect x='15' y='10' width='34' height='44' rx='4' fill='#fff'/><circle cx='26' cy='24' r='5' fill='${a}'/><rect x='34' y='20' width='10' height='3' rx='1.5' fill='${a}'/><rect x='34' y='26' width='8' height='2.5' rx='1.2' fill='#b8c0c6'/><rect x='20' y='36' width='24' height='3' rx='1.5' fill='#b8c0c6'/><rect x='20' y='43' width='18' height='3' rx='1.5' fill='#b8c0c6'/></svg>`;
  return "data:image/svg+xml," + encodeURIComponent(svg);
}

const cval = v => String(v ?? "");
const contactName = (k,lg) => { const m=CV_LABELS[lg]||CV_LABELS.fr; return k==="location"?m.city:k==="phone"?m.phone:k==="email"?m.email:k.charAt(0).toUpperCase()+k.slice(1); };
const contactObj = d => (d.contact&&typeof d.contact==="object")?d.contact:{};
const contactPairs = d => { const c=contactObj(d), lg=cvLang(d); return show(d,"contact") ? Object.keys(c).filter(k=>show(d,"c:"+k)&&has(cval(c[k]))).map(k=>[contactName(k,lg),cval(c[k])]) : []; };
const contactHtml = v => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v) ? `<a href="mailto:${esc(v)}">${esc(v)}</a>` : /^https?:\/\/\S+$/i.test(v) ? `<a href="${esc(v)}">${esc(v)}</a>` : /^\+?[\d][\d\s().-]{6,}$/.test(v) ? `<a href="tel:${esc(v.replace(/[^\d+]/g,""))}">${esc(v)}</a>` : esc(v);
const statsHtml = d => arr(d.stats).length ? `<div class="stats" data-f="stats">${d.stats.map(x=>`<div class="stat"><div class="stat-value">${esc(x.value)}</div><div class="stat-label">${esc(x.label)}</div></div>`).join("")}</div>` : "";
const shortUrl = u => String(u||"").replace(/^https?:\/\/(www\.)?/i,"").replace(/[?#].*$/,"").replace(/\/$/,"");
const linkTxt = (d,x) => esc(x.label) + (d.showUrls ? " · " + esc(shortUrl(x.url)) : "");
const linksInline = d => { const l=vis(d,"link:",d.links); return l.length ? `<div class="links-line" data-f="links">${l.map(x=>`<a href="${esc(x.url)}">${linkTxt(d,x)}</a>`).join("")}</div>` : ""; };
const tagsHtml = (d,e) => { const tags=arr(e.tags).filter(has); return tags.length ? `<div class="entry-tags"><span class="entry-tags-label">Stack :</span>${tags.map(esc).join(" · ")}</div>` : ""; };
const bulletsHtml = list => list.length ? `<ul class="bullets">${list.map(b=>`<li>${esc(b)}</li>`).join("")}</ul>` : "";
const expHtml = d => vis(d,"exp:",d.experience).map(e=>`<div class="entry"><div class="entry-head"><div class="entry-title">${esc(e.title)}</div><div class="entry-date">${esc(e.date)}</div></div>${has(e.org)?`<div class="entry-org">${esc(e.org)}</div>`:""}${bulletsHtml(arr(e.bullets))}${tagsHtml(d,e)}</div>`).join("");
const projLink = (d,x) => has(x.url) ? `<a class="proj-link" href="${esc(x.url)}">${esc(has(x.linkLabel)?x.linkLabel:Lc(d).viewProject)}${d.showUrls?" · "+esc(shortUrl(x.url)):""}</a>` : "";
const projPoints = p => { const b=arr(p.bullets).filter(has); return b.length ? b : (has(p.desc) ? [p.desc] : []); };
const projHtml = d => vis(d,"proj:",d.projects).map(p=>{
  const dt=has(p.date)?`<div class="entry-date">${esc(p.date)}</div>`:"", lk=projLink(d,p);
  return `<div class="entry"><div class="entry-head proj-head"><div class="entry-title">${esc(p.name)}</div>${(dt||lk)?`<div class="proj-meta">${dt}${lk}</div>`:""}</div>${bulletsHtml(projPoints(p))}${tagsHtml(d,p)}</div>`;
}).join("");
const skillsHtml = d => vis(d,"skill:",d.skills).map(x=>`<div class="skill"><span class="skill-name">${esc(x.name)} :</span> <span class="skill-value">${esc(x.value)}</span></div>`).join("");
const formHtml = d => vis(d,"form:",d.formation).map(f=>`<div class="formation-entry">${has(f.year)?`<div class="formation-year">${esc(f.year)}</div>`:""}<div class="formation-title">${esc(f.title)}</div>${has(f.school)?`<div class="formation-school">${esc(f.school)}</div>`:""}</div>`).join("");
const softHtml = d => { const s=vis(d,"soft:",d.softSkills).filter(has); return s.length ? `<p class="plain-line">${s.map(esc).join(" · ")}</p>` : ""; };
const softList = d => { const s=vis(d,"soft:",d.softSkills).filter(has); return s.length ? `<ul class="side-list">${s.map(x=>`<li>${esc(x)}</li>`).join("")}</ul>` : ""; };
const lvl = x => has(x.level) ? " · " + esc(x.level) : "";
const langHtml = d => vis(d,"lang:",d.languages).filter(x=>x&&has(x.name)).map(x=>`<div class="skill"><span class="skill-name">${esc(x.name)}</span><span class="skill-value">${lvl(x)}</span></div>`).join("");
const langSide = d => vis(d,"lang:",d.languages).filter(x=>x&&has(x.name)).map(x=>`<div class="side-item skill-inline"><strong>${esc(x.name)}</strong>${lvl(x)}</div>`).join("");
const certHtml = d => vis(d,"cert:",d.certifications).filter(x=>x&&has(x.title)).map(c=>`<div class="formation-entry">${has(c.year)?`<div class="formation-year">${esc(c.year)}</div>`:""}<div class="formation-title">${esc(c.title)}</div>${has(c.issuer)?`<div class="formation-school">${esc(c.issuer)}</div>`:""}</div>`).join("");
const dotLine = (d,p,l) => { const s=vis(d,p,l).filter(has); return s.length ? `<p class="plain-line">${s.map(esc).join(" · ")}</p>` : ""; };
const dotList = (d,p,l) => { const s=vis(d,p,l).filter(has); return s.length ? `<ul class="side-list">${s.map(x=>`<li>${esc(x)}</li>`).join("")}</ul>` : ""; };
const profileHtml = d => has(d.profile) ? `<p class="profil-text">${esc(d.profile)}</p>` : "";
const sectionAttr = key => DEFAULT_ORDER.includes(key) ? ` data-sec="${key}"` : (key==="liens" ? ` data-f="links"` : "");
const sec = (d,key,title,body) => (body && show(d,key)) ? `<section class="section"${sectionAttr(key)}><div class="section-title">${esc(title)}</div>${body}</section>` : "";
const roleHtml = d => (has(d.role)&&show(d,"role"))?`<div class="role" data-f="identity">${esc(d.role)}</div>`:"";
const headerHtml = d => `<h1 data-f="identity">${esc(FIXED.fullName)}</h1>${roleHtml(d)}${(has(d.availability)&&show(d,"availability"))?`<div class="availability" data-f="identity">${esc(d.availability)}</div>`:""}`;
let photoData = "";
let pdfPhotoOverride = null;
const photoSrc = d => pdfPhotoOverride!==null ? pdfPhotoOverride : (photoData || ((has(d.avatarUrl)&&/^(https?:|data:image\/)/i.test(d.avatarUrl.trim())) ? d.avatarUrl.trim() : ""));
const posOf = d => { const v = Number(d.avatarPos); return (d.avatarPos === undefined || d.avatarPos === "" || !isFinite(v)) ? 30 : Math.max(0, Math.min(100, v)); };
const imgStyle = d => `object-position:50% ${posOf(d)}%;transform:scale(${zoomOf(d)/100});transform-origin:50% ${posOf(d)}%`;
const avatarHtml = d => (photoSrc(d) && show(d,"avatar")) ? `<div class="avatar${d.avatarShape==="square"?" sq":""}" data-f="photo"><img src="${esc(photoSrc(d))}" alt="" referrerpolicy="no-referrer" style="${imgStyle(d)}"></div>` : "";
const sideItems = pairs => pairs.map(x=>`<div class="side-item"><strong>${esc(x[0])}</strong>${contactHtml(x[1])}</div>`).join("");
const CAMERA_SVG = `<svg viewBox="0 0 24 24" fill="none" stroke="#e6ecef" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 8h3l2-3h6l2 3h3v11H4z"/><circle cx="12" cy="13" r="3.5"/></svg>`;

function renderSingle(d){
  const L=Lc(d), cl=contactPairs(d).map(x=>contactHtml(x[1])).join(" · ");
  const m={
    profil:sec(d,"profil",L.profile,profileHtml(d)),
    experience:sec(d,"experience",L.experience,expHtml(d)),
    projets:sec(d,"projets",L.projects,projHtml(d)),
    competences:sec(d,"competences",L.skills,skillsHtml(d)),
    formation:sec(d,"formation",L.education,formHtml(d)),
    certifs:sec(d,"certifs",L.certifications,certHtml(d)),
    langues:sec(d,"langues",L.languages,langHtml(d)),
    softskills:sec(d,"softskills",L.soft,softHtml(d)),
    loisirs:sec(d,"loisirs",L.interests,dotLine(d,"int:",d.interests)),
    infos:sec(d,"infos",L.extra,dotLine(d,"info:",d.extra))
  };
  return `<div class="single"><header class="head"><div>${headerHtml(d)}${cl?`<div class="contact-line" data-f="contact">${cl}</div>`:""}${show(d,"liens")?linksInline(d):""}</div>${avatarHtml(d)}</header>
  ${show(d,"stats")?statsHtml(d):""}
  ${byOrder(d,m)}</div>`;
}
function renderSidebar(d){
  const L=Lc(d);
  const side = (key,label,body) => (body && show(d,key)) ? `<div class="side-block"${sectionAttr(key)}><div class="side-label">${esc(label)}</div>${body}</div>` : "";
  const l = vis(d,"link:",d.links), cp = contactPairs(d);
  const links = l.map(x=>`<a href="${esc(x.url)}">${linkTxt(d,x)}</a>`).join("");
  const skills = vis(d,"skill:",d.skills).map(s=>`<div class="side-item skill-inline"><strong>${esc(s.name)} :</strong> ${esc(s.value)}</div>`).join("");
  const M={profil:sec(d,"profil",L.profile,profileHtml(d)),experience:sec(d,"experience",L.experience,expHtml(d)),projets:sec(d,"projets",L.projects,projHtml(d))};
  const S={competences:side("competences",L.skills,skills),formation:side("formation",L.education,formHtml(d)),certifs:side("certifs",L.certifications,certHtml(d)),langues:side("langues",L.languages,langSide(d)),softskills:side("softskills",L.soft,softList(d)),loisirs:side("loisirs",L.interests,dotList(d,"int:",d.interests)),infos:side("infos",L.extra,dotList(d,"info:",d.extra))};
  return `<div class="main-col"><header class="head">${headerHtml(d)}<div class="head-rule"></div></header>
    ${show(d,"stats")?statsHtml(d):""}${byOrder(d,M)}</div>
    <aside class="sidebar">${avatarHtml(d)}
    ${cp.length?`<div class="side-block" data-f="contact"><div class="side-label">${esc(L.contact)}</div>${sideItems(cp)}</div>`:""}
    ${side("liens",L.links,links?`<div class="side-links">${links}</div>`:"")}
    ${byOrder(d,S)}</aside>`;
}
function renderModern(d){
  const L=Lc(d);
  const l = vis(d,"link:",d.links), cp = contactPairs(d);
  const links = l.length ? `<div class="links-col">${l.map(x=>`<a href="${esc(x.url)}">${linkTxt(d,x)}</a>`).join("")}</div>` : "";
  const skills = vis(d,"skill:",d.skills).map(s=>`<div class="side-item"><strong>${esc(s.name)}</strong>${esc(s.value)}</div>`).join("");
  const M={profil:sec(d,"profil",L.profile,profileHtml(d)),experience:sec(d,"experience",L.experience,expHtml(d)),projets:sec(d,"projets",L.projects,projHtml(d))};
  const S={competences:sec(d,"competences",L.skills,skills),formation:sec(d,"formation",L.education,formHtml(d)),certifs:sec(d,"certifs",L.certifications,certHtml(d)),langues:sec(d,"langues",L.languages,langSide(d)),softskills:sec(d,"softskills",L.soft,softList(d)),loisirs:sec(d,"loisirs",L.interests,dotList(d,"int:",d.interests)),infos:sec(d,"infos",L.extra,dotList(d,"info:",d.extra))};
  return `<header class="m-head"><div class="m-top"><div>${headerHtml(d)}</div>${avatarHtml(d)}</div>${show(d,"stats")?statsHtml(d):""}</header>
    <main class="main">${byOrder(d,M)}</main>
    <aside class="aside">${cp.length?`<section class="section" data-f="contact"><div class="section-title">${esc(L.contact)}</div>${sideItems(cp)}</section>`:""}${sec(d,"liens",L.links,links)}${byOrder(d,S)}</aside>`;
}
const letterDef = d => Object.assign({recipient:"",company:"",address:"",city:"",date:"",subject:"",greeting:"",body:"",closing:"",signature:""}, d.letter||{});
const realCo = v => (has(v)&&!/^\s*\[.*\]\s*$/.test(v)) ? v.trim() : "";
const companyOf = d => (docMode==="letter"&&realCo(letterDef(d).company)) || realCo(d.company);
const positionOf = d => realCo(d.position) || realCo(String(d.role||"").split("·")[0]);
const kindOf = d => docMode==="letter" ? Lc(d).ltDoc : Lc(d).title;
const SHORT_KIND = {
  fr:{cv:"CV",letter:"Lettre",both:"CV-Lettre"},
  en:{cv:"CV",letter:"Letter",both:"CV-Letter"},
  it:{cv:"CV",letter:"Lettera",both:"CV-Lettera"}
};
const titleParts = d => [FIXED.fullName, companyOf(d) || positionOf(d), kindOf(d)].filter(has);
const docTitle = d => titleParts(d).join(" – ");
const slug = s => String(s).normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/[^\w\s-]/g,"").trim().replace(/\s+/g,"-");
const fileKey = () => pdfScope==="both" ? "fileBoth" : pdfScope==="letter" ? "fileLetter" : "fileCv";
const cleanFile = s => String(s||"").normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/[\\\/:*?"<>|]+/g,"").replace(/\.pdf$/i,"").trim().replace(/\s+/g,"-");
const autoBase = d => withMode(scopeMode(), () =>
  [FIXED.fullName, companyOf(d) || positionOf(d), SHORT_KIND[cvLang(d)][pdfScope]]
    .map(slug).filter(Boolean).join("_")
);
const fileBase = d => cleanFile(d[fileKey()]) || autoBase(d);
function renderLetter(d){
  const l=letterDef(d), L=Lc(d), c=contactObj(d);
  const dt=has(l.date)?l.date:new Date().toLocaleDateString(L.loc,{day:"numeric",month:"long",year:"numeric"});
  const city=has(l.city)?l.city:cval(c.location);
  const co=has(l.company)?l.company:cval(d.company);
  const paras=String(l.body||"").split(/\n\s*\n/).filter(has).map(p=>`<p>${esc(p.trim()).replace(/\n/g,"<br>")}</p>`).join("");
  const rec=[[l.recipient,""],[co,"rc"],[l.address,""]].filter(x=>has(x[0])).map(x=>`<div${x[1]?` class="${x[1]}"`:""}>${esc(x[0])}</div>`).join("");
  const from=contactPairs(d).map(x=>`<div>${contactHtml(x[1])}</div>`).join("");
  return `<div class="letter"><div class="lt-from"><strong class="lt-name">${esc(FIXED.fullName)}</strong><div class="lt-contacts">${from}</div></div>
  ${rec?`<div class="lt-rec">${rec}</div>`:""}
  <div class="lt-date">${esc(L.ltDate(city,dt))}</div>
  ${has(l.subject)?`<div class="lt-subj"><strong>${esc(L.ltSubject)} : ${esc(l.subject)}</strong></div>`:""}
  <div class="lt-body"><p>${esc(has(l.greeting)?l.greeting:L.ltGreeting)}</p>${paras}<p>${esc(has(l.closing)?l.closing:L.ltClosing)}</p></div>
  <div class="lt-sign"><div class="lt-sign-space"></div><strong>${esc(has(l.signature)?l.signature:FIXED.fullName)}</strong></div></div>`;
}
const RENDERERS = {pdf:renderSingle,bold:renderSingle,classic:renderSingle,minimal:renderSingle,ats:renderSingle,editorial:renderSingle,compact:renderSingle,sidebar:renderSidebar,modern:renderModern};
const bodyHtml = d => docMode==="letter" ? renderLetter(d) : RENDERERS[themeOf(d)](d);

function renderCV(d){
  const html = bodyHtml(d);
  preview.className = "page" + clsOf(d);
  preview.style.cssText = vars(d);
  return html;
}
function buildStandaloneHtml(d, forPdf){
  return `<!DOCTYPE html>
<html lang="${cvLang(d)}"><head><meta charset="UTF-8"><title>${esc(docTitle(d))}</title>
<link rel="icon" type="image/svg+xml" href="${faviconUrl(accentOf(d))}">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&family=Lato:wght@400;700;900&family=Poppins:wght@400;500;600;700;800&family=Source+Sans+3:wght@400;600;700;800&family=Merriweather:wght@400;700&family=Playfair+Display:wght@500;600;700&display=swap" rel="stylesheet">
<style>${cvStyles}</style>
${forPdf ? `<style>html,body{margin:0;background:#fff}.page{box-shadow:none}</style>` : `<style>@page{size:A4;margin:0}body{margin:0;background:#e9ecef;display:flex;justify-content:center}.page{box-shadow:none}@media print{body{background:#fff}*{-webkit-print-color-adjust:exact;print-color-adjust:exact}}</style>`}
</head><body><div class="page${clsOf(d)}" style="${vars(d)}">${bodyHtml(d)}</div></body></html>`;
}

const jsonInput=$("jsonInput"), preview=$("preview"), statusEl=$("status"), toastEl=$("toast"), pageBox=$("pageBox"), pageGuides=$("pageGuides"), pageInfo=$("pageInfo"), panelEl=$("panelEl"), formEl=$("formEditor");
let toastTimer, jsonErr=null;
const setStatus=(m,e)=>{statusEl.textContent=m;statusEl.className=e?"error":"ok"};
const showToast=(m,ms)=>{clearTimeout(toastTimer);toastEl.textContent=m;toastEl.classList.add("show");toastTimer=setTimeout(()=>toastEl.classList.remove("show"),ms)};

let hist=[], hi=-1, histLock=false, histTimer;
const updUndo=()=>{$("btnUndo").disabled=hi<=0;$("btnRedo").disabled=hi>=hist.length-1};
function persist(){ try{ localStorage.setItem("cv-autosave",JSON.stringify({d:lite(currentData),p:currentPreset})); }catch(e){} }
function histPush(){
  if(histLock)return;
  const s=JSON.stringify(currentData); if(hist[hi]===s)return;
  hist=hist.slice(0,hi+1); hist.push(s); if(hist.length>100)hist.shift(); hi=hist.length-1;
  updUndo(); persist();
}
const histSched=()=>{clearTimeout(histTimer);histTimer=setTimeout(histPush,500)};
function histGo(n){
  clearTimeout(histTimer); histPush();
  const j=hi+n; if(j<0||j>=hist.length)return;
  hi=j; currentData=JSON.parse(hist[hi]); jsonErr=null; renderErr();
  dirtyPaths.clear();
  histLock=true; buildForm(); refresh(true); histLock=false; updUndo(); persist();
}

const PAGE_W_PX=210*96/25.4, PAGE_H_PX=297*96/25.4;
const SHEET_GAP=24;
let lastK=1, lastPages=1;
const onePageOn=()=>docMode==="cv"&&currentData.onePage!==false;
function fitPage(el,enabled){
  el.style.transform="none"; el.style.width=PAGE_W_PX+"px"; el.style.minHeight=PAGE_H_PX+"px";
  let k=1;
  const minK=Math.min(1,Math.max(.70,MIN_BODY_PX/styleOf(currentData).size));
  if(enabled && el.offsetHeight>PAGE_H_PX+1){
    let ok=false;
    for(let s=.98;s>=minK-1e-9;s-=.02){
      el.style.width=(PAGE_W_PX/s)+"px"; el.style.minHeight=(PAGE_H_PX/s)+"px";
      if(el.offsetHeight<=PAGE_H_PX/s+1){k=s;ok=true;break}
    }
    if(!ok){k=minK;el.style.width=(PAGE_W_PX/k)+"px";el.style.minHeight=(PAGE_H_PX/k)+"px"}
  }
  return k;
}
function updatePreviewLayout(){
  const k=fitPage(preview,onePageOn()), h=preview.offsetHeight*k;
  preview.style.transform=k<1?`scale(${k})`:"none";
  const pages=Math.max(1,Math.ceil((h-2)/PAGE_H_PX)), total=pages*PAGE_H_PX+(pages-1)*SHEET_GAP;
  const bg=styleOf(currentData).bg, s0=$("sheet0");
  pageBox.querySelectorAll(".sheet.clone").forEach(x=>x.remove());
  for(let i=1;i<pages;i++){
    const sh=document.createElement("div"); sh.className="sheet clone"; sh.style.background=bg; sh.dataset.pg=(i+1)+" / "+pages;
    const c=preview.cloneNode(true); c.removeAttribute("id"); c.style.top=(-i*PAGE_H_PX)+"px";
    sh.appendChild(c); pageBox.appendChild(sh);
  }
  s0.style.background=bg; s0.dataset.pg=pages>1?"1 / "+pages:"";
  pageBox.style.width=PAGE_W_PX+"px"; pageBox.style.height=total+"px"; pageBox.style.setProperty("--ch",h+"px");
  const avail=pageBox.parentElement.clientWidth-(innerWidth<=960?24:40), m=(avail>100&&avail<PAGE_W_PX)?avail/PAGE_W_PX:1;
  pageBox.style.transformOrigin="0 0"; pageBox.style.transform=m<1?`scale(${m})`:"none";
  pageBox.style.marginRight=m<1?`${-PAGE_W_PX*(1-m)}px`:"0"; pageBox.style.marginBottom=m<1?`${-total*(1-m)}px`:"0";
  lastK=k; lastPages=pages;
  pageInfo.textContent=pages+" "+t(pages>1?"pageMany":"pageOne")+(k<1?" · "+Math.round(k*100)+"%":"");
  pageInfo.className=pages>1?"warn":"";
}

const CTRL=[["cInk","ink"],["cText","text"],["cBand","band"],["cBandText","bandText"],["cBg","bg"],["cLink","link"],["cFont","font"],["cSize","size"],["cSpace","space"],["cMargin","margin"]];
Object.keys(FONTS).forEach(f=>{const o=document.createElement("option");o.value=o.textContent=f;$("cFont").appendChild(o)});
CTRL.forEach(([id,k])=>$(id).addEventListener("input",e=>{ST()[k]=e.target.type==="range"?+e.target.value:e.target.value;refresh(true)}));
$("accentInput").addEventListener("input",e=>{currentData.accent=e.target.value;refresh(true)});

const THUMB_W=88;
const THUMB_H=Math.round(THUMB_W*PAGE_H_PX/PAGE_W_PX);
const THUMB_DELAY=300;
let thumbSig="",thumbTimer;

function fitThumb(page){
  const scale=THUMB_W/PAGE_W_PX;
  page.style.cssText+=`;width:${PAGE_W_PX}px;height:${PAGE_H_PX}px;transform:scale(${scale})`;
  const frame=document.createElement("span");
  frame.className="thumb";
  frame.style.cssText=`width:${THUMB_W}px;height:${THUMB_H}px`;
  frame.appendChild(page);
  return frame;
}

function themeThumb(key){
  const data=clone(currentData);
  data.theme=key;
  data.accent=THEMES[key].accent;
  data.style=Object.assign({},data.style);
  delete data.style.band;
  delete data.style.bg;
  const page=document.createElement("div");
  page.className="page"+pageCls(data);
  page.style.cssText=vars(data);
  page.innerHTML=RENDERERS[key](data);
  return fitThumb(page);
}

function letterThumb(key){
  const data=clone(currentData);
  data.letterDesign=key;
  const page=document.createElement("div");
  page.className="page"+letterCls(data);
  page.style.cssText=vars(data);
  page.innerHTML=renderLetter(data);
  return fitThumb(page);
}

function renderThumbs(){
  const letter=docMode==="letter";
  const card=$(letter?"cardLetterDesign":"cardDesign");
  if(card.hidden||!card.open)return;
  const signature=docMode+"|"+uiLang+"|"+JSON.stringify(currentData)+"|"+photoSrc(currentData).length;
  if(signature===thumbSig)return;
  thumbSig=signature;
  document.querySelectorAll(letter?"#letterPicker .theme-btn":"#themePicker .theme-btn").forEach(button=>{
    const thumb=letter?letterThumb(button.dataset.ld):themeThumb(button.dataset.theme);
    button.querySelector(".thumb-slot").replaceChildren(thumb);
  });
}

function scheduleThumbs(){
  clearTimeout(thumbTimer);
  thumbTimer=setTimeout(renderThumbs,THUMB_DELAY);
}

$("cardDesign").addEventListener("toggle",scheduleThumbs);
$("cardLetterDesign").addEventListener("toggle",scheduleThumbs);

function buildLists(){
  thumbSig="";
  $("palettes").innerHTML="";
  PALETTES.forEach((p,i)=>{
    const b=document.createElement("button");b.className="pal";b.title=t("pal."+i);b.dataset.a=p.a;b.dataset.b=p.b;
    b.innerHTML=`<i style="background:linear-gradient(135deg,${p.b} 50%,${p.a} 50%)"></i>${esc(t("pal."+i))}`;
    b.onclick=()=>{currentData.accent=p.a;ST().band=p.b;refresh(true)};
    $("palettes").appendChild(b);
  });
  $("textPalettes").innerHTML="";
  TEXT_PRESETS.forEach((p,i)=>{
    const b=document.createElement("button");b.className="pal";b.title=t("tpal."+i);b.dataset.i=p.i;b.dataset.t=p.t;
    b.innerHTML=`<i style="background:linear-gradient(135deg,${p.i} 50%,${p.t} 50%)"></i>${esc(t("tpal."+i))}`;
    b.onclick=()=>{Object.assign(ST(),{ink:p.i,text:p.t});refresh(true)};
    $("textPalettes").appendChild(b);
  });
  $("themePicker").innerHTML="";
  Object.entries(THEMES).forEach(([key,th])=>{
    const b=document.createElement("button");b.className="theme-btn";b.dataset.theme=key;b.innerHTML=`<span class="thumb-slot"></span><span class="theme-name">${esc(t("theme."+key))}</span>`;
    b.onclick=()=>{currentData.theme=key;currentData.accent=th.accent;const s=ST();delete s.band;delete s.bg;refresh(true);setStatus(t("st.theme",{n:t("theme."+key)}),false)};
    $("themePicker").appendChild(b);
  });
  $("letterPicker").innerHTML="";
  LETTER_DESIGNS.forEach(key=>{
    const b=document.createElement("button");b.className="theme-btn";b.dataset.ld=key;b.innerHTML=`<span class="thumb-slot"></span><span class="theme-name">${esc(t("ltd."+key))}</span>`;
    b.onclick=()=>{currentData.letterDesign=key;refresh(true);setStatus(t("st.theme",{n:t("ltd."+key)}),false)};
    $("letterPicker").appendChild(b);
  });
}
$("presetSel").onchange=e=>{loadPreset(e.target.value);dirtyPaths.clear();buildForm();refresh(true);setStatus(t("st.preset",{n:presetLabel(currentPreset)}),false)};
$("btnReset").onclick=()=>{loadPreset(currentPreset);dirtyPaths.clear();buildForm();refresh(true);setStatus(t("st.presetReload"),false)};
$("btnRestorePresets").onclick=()=>{putHidden([]);buildPresetSel();renderSaved()};
$("btnUndo").onclick=()=>histGo(-1);
$("btnRedo").onclick=()=>histGo(1);
$("cvLangSel").onchange=e=>{currentData.lang=e.target.value;refresh(true)};
$("onePage").addEventListener("change",e=>{currentData.onePage=e.target.checked;refresh(true)});
$("showUrls").addEventListener("change",e=>{currentData.showUrls=e.target.checked;refresh(true)});

function setDoc(m){
  docMode=m;
  if(m==="letter"&&!currentData.letter)currentData.letter=clone(LETTER_TPL[cvLang(currentData)]);
  buildForm(); refresh(true);
}
document.querySelectorAll("#docSw .lang-btn").forEach(b=>b.onclick=()=>setDoc(b.dataset.doc));
document.querySelectorAll("#scopeSw .lang-btn").forEach(b=>b.onclick=()=>{
  pdfScope=b.dataset.scope;
  try{ localStorage.setItem("pdf-scope",pdfScope); }catch(e){}
  refresh(false);
});

const selSv = new Set();
let renameKey = null;
function saveCurrent(name){
  const a=getSaved(), nm=(name||"").trim()||"CV "+(a.length+1), ex=a.find(x=>x.name===nm);
  const item={id:ex?ex.id:Date.now().toString(36),name:nm,ts:Date.now(),data:lite(currentData)};
  if(ex)Object.assign(ex,item);else a.unshift(item);
  if(putSaved(a)){currentPreset="u:"+item.id;buildPresetSel();renderSaved();persist();setStatus(t("st.saved",{n:nm}),false)}
}
function renderSaved(){
  $("btnRestorePresets").hidden=!getHidden().length;
  const keys=allKeys();
  [...selSv].forEach(k=>{if(!keys.includes(k))selSv.delete(k)});
  const sv=getSaved();
  $("savedList").innerHTML=keys.length?keys.map(k=>{
    const b=!!PRESETS[k], x=b?null:sv.find(v=>"u:"+v.id===k);
    if(!b&&!x)return "";
    const name=b?PRESETS[k].label:x.name;
    const sub=b?t("builtinBadge"):`${t("theme."+themeOf(x.data||{}))} · ${new Date(x.ts).toLocaleString(uiLang)}`;
    const editing=renameKey===k&&!b;
    const nm=editing?`<input type="text" class="sv-rename" data-k="${esc(k)}" value="${esc(name)}" autocomplete="off">`:`<b>${esc(name)}</b>`;
    const acts=editing
      ?`<button type="button" class="primary" data-sv="rnok" data-k="${esc(k)}">${esc(t("confirm"))}</button><button type="button" data-sv="rncancel" data-k="${esc(k)}">${esc(t("cancel"))}</button>`
      :`<button type="button" data-sv="load" data-k="${esc(k)}">${esc(t("load"))}</button>${b?"":`<button type="button" data-sv="rn" data-k="${esc(k)}">${esc(t("rename"))}</button>`}<button type="button" class="sv-del" data-sv="del" data-k="${esc(k)}">${esc(t("del"))}</button>`;
    return `<div class="sv-item${k===currentPreset?" cur":""}${selSv.has(k)?" sel":""}"><input type="checkbox" data-sel="${esc(k)}" ${selSv.has(k)?"checked":""}><div class="sv-info">${nm}<small>${esc(sub)}</small></div><div class="sv-acts">${acts}</div></div>`;
  }).join(""):`<p class="hint">${esc(t("savedEmpty"))}</p>`;
  $("svAll").checked=keys.length>0&&keys.every(k=>selSv.has(k));
  $("svAll").disabled=!keys.length;
  $("btnSvDelSel").disabled=!selSv.size;
  $("btnSvDelSel").textContent=t("delSelected",{n:selSv.size});
  const inp=$("savedList").querySelector(".sv-rename");
  if(inp){inp.focus();inp.select()}
}
function deleteKeys(keys){
  const wasCur=keys.includes(currentPreset);
  const us=keys.filter(k=>k.startsWith("u:")), bs=keys.filter(k=>!k.startsWith("u:"));
  if(us.length)putSaved(getSaved().filter(v=>!us.includes("u:"+v.id)));
  if(bs.length)putHidden([...new Set([...getHidden(),...bs])]);
  keys.forEach(k=>selSv.delete(k));
  if(renameKey&&keys.includes(renameKey))renameKey=null;
  if(wasCur){const rest=allKeys();loadPreset(rest[0]||"elivie");dirtyPaths.clear();buildForm();refresh(true)}
  buildPresetSel();renderSaved();setStatus(t("st.deleted"),false);
}
function commitRename(){
  const inp=$("savedList").querySelector(".sv-rename"); if(!inp)return;
  const k=inp.dataset.k, nm=inp.value.trim();
  if(!nm){showToast(t("err.nameEmpty"),2500);return}
  const a=getSaved(), x=a.find(v=>"u:"+v.id===k);
  if(!x){renameKey=null;renderSaved();return}
  if(a.some(v=>v!==x&&v.name===nm)){showToast(t("err.nameUsed"),2500);return}
  x.name=nm;
  if(putSaved(a)){renameKey=null;buildPresetSel();renderSaved();setStatus(t("st.renamed",{n:nm}),false)}
}
$("btnSaved").onclick=()=>{renameKey=null;selSv.clear();renderSaved();$("saveName").value="";$("savedModal").hidden=false};
$("btnSavedClose").onclick=()=>{$("savedModal").hidden=true};
$("btnSaveNew").onclick=()=>{saveCurrent($("saveName").value);$("saveName").value=""};
$("saveName").addEventListener("keydown",e=>{if(e.key==="Enter")$("btnSaveNew").click()});
$("btnSvDelSel").onclick=()=>{
  const keys=[...selSv]; if(!keys.length)return;
  if(confirm(t("delManyConfirm",{n:keys.length})))deleteKeys(keys);
};
$("svAll").addEventListener("change",e=>{
  selSv.clear();
  if(e.target.checked)allKeys().forEach(k=>selSv.add(k));
  renderSaved();
});
$("savedModal").addEventListener("change",e=>{
  const k=e.target.dataset&&e.target.dataset.sel; if(!k)return;
  e.target.checked?selSv.add(k):selSv.delete(k);
  renderSaved();
});
$("savedModal").addEventListener("keydown",e=>{
  if(!e.target.classList||!e.target.classList.contains("sv-rename"))return;
  if(e.key==="Enter"){e.preventDefault();commitRename()}
  else if(e.key==="Escape"){e.stopPropagation();renameKey=null;renderSaved()}
});
$("savedModal").addEventListener("click",e=>{
  if(e.target.id==="savedModal"){e.target.hidden=true;return}
  const b=e.target.closest("[data-sv]"); if(!b)return;
  const k=b.dataset.k, act=b.dataset.sv;
  if(act==="load"){loadPreset(k);dirtyPaths.clear();buildPresetSel();buildForm();refresh(true);$("savedModal").hidden=true;setStatus(t("st.preset",{n:presetLabel(k)}),false)}
  else if(act==="rn"){renameKey=k;renderSaved()}
  else if(act==="rncancel"){renameKey=null;renderSaved()}
  else if(act==="rnok")commitRename();
  else if(act==="del"&&confirm(t("delConfirm",{n:presetLabel(k)})))deleteKeys([k]);
});
$("btnSvExport").onclick=()=>{
  const payload={app:"cv-studio",v:1,presets:getSaved().map(x=>({id:x.id,name:x.name,ts:x.ts,data:lite(x.data||{})}))};
  const a=document.createElement("a");
  a.href=URL.createObjectURL(new Blob([JSON.stringify(payload,null,2)],{type:"application/json"}));
  a.download="cv-studio-presets.json";a.click();
  setTimeout(()=>URL.revokeObjectURL(a.href),1000);
};
$("btnSvImport").onclick=()=>$("svImportFile").click();
$("svImportFile").addEventListener("change",e=>{
  const f=e.target.files&&e.target.files[0]; e.target.value="";
  if(!f)return;
  const fr=new FileReader();
  fr.onerror=()=>showToast(t("err.readFile"),3500);
  fr.onload=()=>{
    try{
      const p=JSON.parse(fr.result), list=Array.isArray(p)?p:p&&p.presets;
      if(!Array.isArray(list))throw 0;
      const a=getSaved(), names=new Set(a.map(x=>x.name));
      let n=0;
      list.forEach((x,i)=>{
        if(!x||typeof x.data!=="object"||x.data===null||Array.isArray(x.data))return;
        let nm=String(x.name||"CV "+(a.length+1)).trim()||"CV", base=nm, c=2;
        while(names.has(nm))nm=base+" ("+(c++)+")";
        names.add(nm);
        a.unshift({id:Date.now().toString(36)+i+n,name:nm,ts:Number(x.ts)||Date.now(),data:lite(x.data)});n++;
      });
      if(!n)throw 0;
      if(putSaved(a)){buildPresetSel();renderSaved();setStatus(t("st.imported",{n}),false)}
    }catch(err){showToast(t("err.importBad"),3500)}
  };
  fr.readAsText(f);
});
document.addEventListener("keydown",e=>{
  if(e.key==="Escape"&&!$("savedModal").hidden){$("savedModal").hidden=true;return}
  if(!(e.ctrlKey||e.metaKey))return;
  if(/^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName||""))return;
  const k=e.key.toLowerCase();
  if(k==="z"){e.preventDefault();histGo(e.shiftKey?1:-1)}
  else if(k==="y"){e.preventDefault();histGo(1)}
});

$("btnPhoto").onclick=()=>$("photoFile").click();
$("photoFile").addEventListener("change",e=>{
  const f=e.target.files&&e.target.files[0]; e.target.value="";
  if(!f)return;
  if(!/^image\//.test(f.type)){showToast(t("err.imageType"),3500);return}
  const fr=new FileReader();
  fr.onerror=()=>showToast(t("err.readFile"),3500);
  fr.onload=()=>{
    const img=new Image();
    img.onerror=()=>showToast(t("err.badImage"),3500);
    img.onload=()=>{
      const M=700,r=Math.min(1,M/Math.max(img.naturalWidth,img.naturalHeight));
      const c=document.createElement("canvas");c.width=Math.max(1,Math.round(img.naturalWidth*r));c.height=Math.max(1,Math.round(img.naturalHeight*r));
      const x=c.getContext("2d");x.fillStyle="#ffffff";x.fillRect(0,0,c.width,c.height);x.drawImage(img,0,0,c.width,c.height);
      photoData=c.toDataURL("image/jpeg",.9);
      currentData.hide=arr(currentData.hide).filter(h=>h!=="avatar");
      refresh(true);setStatus(t("st.photoAdded"),false);
    };
    img.src=fr.result;
  };
  fr.readAsDataURL(f);
});
$("btnPhotoDel").onclick=()=>{photoData="";currentData.avatarUrl="";refresh(true);setStatus(t("st.photoRemoved"),false)};
$("photoUrl").addEventListener("input",e=>{
  const v=e.target.value.trim();
  currentData.avatarUrl=v;
  if(v){photoData="";currentData.hide=arr(currentData.hide).filter(h=>h!=="avatar")}
  refresh(true);
});
$("headPhoto").onclick=()=>{
  if(!photoSrc(currentData)){$("photoFile").click();return}
  setView("set");
  const card=$("cardPhoto");card.open=true;
  setTimeout(()=>card.scrollIntoView({behavior:"smooth",block:"start"}),520);
};
$("avatarShape").addEventListener("change",e=>{currentData.avatarShape=e.target.value;refresh(true)});
$("avatarSide").addEventListener("change",e=>{currentData.avatarSide=e.target.value;refresh(true)});
$("avSize").addEventListener("input",e=>{currentData.avatarSize=+e.target.value;refresh(true)});
$("avZoom").addEventListener("input",e=>{currentData.avatarZoom=+e.target.value;refresh(true)});
$("avPos").addEventListener("input",e=>{currentData.avatarPos=+e.target.value;refresh(true)});
$("avEdge").addEventListener("input",e=>{currentData.avatarEdge=+e.target.value;refresh(true)});
$("avGap").addEventListener("input",e=>{currentData.avatarGap=+e.target.value;refresh(true)});
$("btnAvReset").onclick=()=>{["avatarShape","avatarSide","avatarSize","avatarZoom","avatarPos","avatarEdge","avatarGap"].forEach(k=>delete currentData[k]);refresh(true);setStatus(t("st.photoReset"),false)};
if(document.fonts&&document.fonts.ready)document.fonts.ready.then(updatePreviewLayout);

const openGroups=new Set();
const GP={contact:"contact",links:"liens",experience:"experience",projects:"projets",skills:"competences",formation:"formation",soft:"softskills",languages:"langues",certifications:"certifs",interests:"loisirs",extra:"infos"};
const PARENT={"c:":"contact","link:":"liens","exp:":"experience","proj:":"projets","skill:":"competences","form:":"formation","soft:":"softskills","lang:":"langues","cert:":"certifs","int:":"loisirs","info:":"infos"};
const groupOn = (d,id,items) => GP[id] ? show(d,GP[id]) : items.every(([k])=>show(d,k));
function buildChecks(){
  const d=currentData, c=contactObj(d);
  const lst=(p,l,f)=>arr(l).map((x,i)=>[p+i,f(x)||("#"+(i+1))]);
  const groups=[
    ["sections",SECTION_KEYS.map(k=>[k,t("sec."+k)])],
    ["contact",Object.keys(c).filter(k=>has(cval(c[k]))).map(k=>["c:"+k,contactName(k,uiLang)])],
    ["header",[["role",t("f.role")],["availability",t("f.availability")],["avatar",t("cardPhoto")]]],
    ["links",lst("link:",d.links,x=>x.label)],
    ["experience",lst("exp:",d.experience,x=>x.title)],
    ["projects",lst("proj:",d.projects,x=>x.name)],
    ["skills",lst("skill:",d.skills,x=>x.name)],
    ["formation",lst("form:",d.formation,x=>x.title)],
    ["soft",lst("soft:",d.softSkills,x=>x)],
    ["languages",lst("lang:",d.languages,x=>x&&x.name)],
    ["certifications",lst("cert:",d.certifications,x=>x&&x.title)],
    ["interests",lst("int:",d.interests,x=>x)],
    ["extra",lst("info:",d.extra,x=>x)]
  ];
  $("sectionChecks").innerHTML=groups.filter(g=>g[1].length).map(([id,items])=>{
    const on=items.filter(([k])=>show(d,k)).length, off=GP[id]&&!show(d,GP[id]);
    const master=id==="sections"?"":`<input type="checkbox" data-grp="${id}" ${groupOn(d,id,items)?"checked":""}>`;
    return `<details class="chk-group" data-g="${id}" ${openGroups.has(id)?"open":""}><summary>${master}<span>${esc(t("grp."+id))}</span><em class="${off?"off":""}">${on}/${items.length}${off?" · "+esc(t("sectionHidden")):""}</em></summary><div class="checks">${items.map(([k,l])=>`<label title="${esc(l)}"><input type="checkbox" data-sec="${esc(k)}" ${show(d,k)?"checked":""}><span>${esc(l)}</span></label>`).join("")}</div></details>`;
  }).join("");
}
$("sectionChecks").addEventListener("toggle",e=>{
  const g=e.target.dataset&&e.target.dataset.g; if(!g)return;
  e.target.open?openGroups.add(g):openGroups.delete(g);
},true);
$("sectionChecks").addEventListener("change",e=>{
  const grp=e.target.dataset&&e.target.dataset.grp;
  if(grp){
    const h=new Set(arr(currentData.hide));
    if(GP[grp])e.target.checked?h.delete(GP[grp]):h.add(GP[grp]);
    else HEADER_KEYS.forEach(k=>e.target.checked?h.delete(k):h.add(k));
    currentData.hide=[...h];
    refresh(true);
    return;
  }
  const k=e.target.dataset&&e.target.dataset.sec; if(!k)return;
  const h=new Set(arr(currentData.hide)); e.target.checked?h.delete(k):h.add(k);
  if(e.target.checked){const pf=Object.keys(PARENT).find(x=>k.startsWith(x));if(pf&&h.has(PARENT[pf])){h.delete(PARENT[pf]);setStatus(t("st.sectionShown"),false)}}
  currentData.hide=[...h]; refresh(true);
});

const STOP=new Set(("les des une aux par pour dans sur avec sans que qui quoi dont est sont etre avoir ont plus tres vous nous notre votre vos nos leur leurs cette cet ces ainsi aussi mais donc car comme entre chez vers sous lors afin tout tous toute toutes pouvez serez sera fait faire etc poste offre entreprise profil missions mission annees years anni "+
"the and for with that this you your are our will have has from not but all can their they who what which about into over more other such also able within between through any may must should would could been being were was than then them its his her she him how when where while both each per via "+
"gli delle degli della dei del dal dalla dalle nel nella nelle sul sulla con che chi non una uno sono essere avere abbiamo siamo come anche piu molto ogni tra fra suo sua suoi loro nostro nostra vostro vostra presso questa questo questi queste cui dove quando oltre sulle alla alle agli nei nell dell all sull").split(" "));
const norm=s=>String(s||"").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"");
const toks=s=>norm(s).split(/[^a-z0-9+#]+/).filter(w=>w.length>=3||(w.length===2&&/[+#]/.test(w)));
const stem=w=>w.length>3?w.replace(/(s|x)$/,""):w;
function keywordsOf(txt){
  const m=new Map();let i=0;
  toks(txt).forEach(w=>{
    if(STOP.has(w)||/^\d+$/.test(w))return;
    const s=stem(w),e=m.get(s);
    if(e)e.n++;else m.set(s,{s,w,n:1,i:i++});
  });
  return [...m.values()].sort((a,b)=>b.n-a.n||a.i-b.i).slice(0,30);
}
function cvPlain(d){
  const tmp=document.createElement("div");
  tmp.innerHTML=RENDERERS[themeOf(d)](d).replace(/<img[^>]*>/g,"");
  return tmp.textContent||"";
}
const hexOk=h=>/^#[0-9a-f]{6}$/i.test(h||"");
const lum=h=>{const n=parseInt(h.slice(1),16);return [n>>16,(n>>8)&255,n&255].map(v=>{v/=255;return v<=.03928?v/12.92:Math.pow((v+.055)/1.055,2.4)}).reduce((a,v,i)=>a+v*[.2126,.7152,.0722][i],0)};
const ratio=(a,b)=>{const x=lum(a),y=lum(b);return (Math.max(x,y)+.05)/(Math.min(x,y)+.05)};
function strs(o,out){
  if(typeof o==="string")out.push(o);
  else if(Array.isArray(o))o.forEach(x=>strs(x,out));
  else if(o&&typeof o==="object")Object.values(o).forEach(x=>strs(x,out));
  return out;
}
function renderAts(){
  const rep=$("atsReport"),kw=$("atsKw"); if(!rep||!kw)return;
  const d=currentData,th=themeOf(d),s=styleOf(d),a=accentOf(d),it=[];
  const two=th==="sidebar"||th==="modern", atsTh=["ats","editorial","compact"].includes(th);
  it.push(two?["warn",t("ats.layoutWarn")]:atsTh?["ok",t("ats.layoutAts")]:["ok",t("ats.layoutOk")]);
  const pairs=[["ctr.body",s.text,s.bg,4.5],["ctr.ink",s.ink,s.bg,4.5],["ctr.accent",a,s.bg,3]];
  if(["sidebar","bold","modern"].includes(th)){
    pairs.push(["ctr.band",s.bandText,s.band,4.5]);
    pairs.push(["ctr.accentBand",th==="sidebar"?a:mix(a,.5),s.band,3]);
  }
  const bad=pairs.filter(p=>hexOk(p[1])&&hexOk(p[2])&&ratio(p[1],p[2])<p[3]);
  it.push(bad.length?["bad",t("ats.contrastBad",{l:bad.map(p=>`${t(p[0])} ${ratio(p[1],p[2]).toFixed(1)}:1 (min ${p[3]}:1)`).join(" ; ")})]:["ok",t("ats.contrastOk")]);
  const px=s.size*lastK, pxs=(Math.round(px*10)/10).toString();
  it.push(px<8.5?["bad",t("ats.sizeBad",{px:pxs,m:MIN_BODY_PX})]:px<MIN_BODY_PX?["warn",t("ats.sizeWarn",{px:pxs,m:MIN_BODY_PX})]:["ok",t("ats.sizeOk",{px:pxs})]);
  if(lastPages>2)it.push(["warn",t("ats.pagesWarn",{n:lastPages})]);
  const c=contactObj(d), okC=k=>show(d,"contact")&&show(d,"c:"+k)&&has(cval(c[k]));
  if(!(okC("email")&&okC("phone")))it.push(["warn",t("ats.contactBad")]);
  const found=[...new Set((strs([d.role,d.profile,d.experience,d.projects,d.skills,d.formation,d.letter],[]).join("\n").match(/\[[^\]\n]{1,40}\]/g))||[])];
  if(found.length)it.push(["warn",t("ats.placeholder",{l:found.slice(0,4).join(" ")})]);
  if(atsTh&&photoSrc(d)&&show(d,"avatar"))it.push(["warn",t("ats.photoAts")]);
  if(has(d.profile)&&d.profile.length>650)it.push(["warn",t("ats.profileLong",{n:d.profile.length})]);
  rep.innerHTML=it.map(([l,m])=>`<div class="ats-item ${l}"><i>${l==="ok"?"✓":l==="warn"?"!":"✕"}</i><span>${esc(m)}</span></div>`).join("");
  const ks=keywordsOf($("jobText").value);
  if(!ks.length){kw.innerHTML=`<p class="hint">${esc(t("atsKwEmpty"))}</p>`;return}
  const have=new Set(toks(cvPlain(d)).map(stem));
  const f=ks.filter(k=>have.has(k.s)), m=ks.filter(k=>!have.has(k.s));
  const chips=(l,c)=>l.map(k=>`<span class="kw-chip ${c}">${esc(k.w)}</span>`).join("");
  kw.innerHTML=`<div class="kw-sum">${esc(t("atsKwSummary",{f:f.length,n:ks.length}))}</div>`
    +(m.length?`<div class="kw-h">${esc(t("atsMissing",{n:m.length}))}</div><div class="kw-chips">${chips(m,"no")}</div>`:"")
    +(f.length?`<div class="kw-h">${esc(t("atsFound",{n:f.length}))}</div><div class="kw-chips">${chips(f,"ok")}</div>`:"");
}
$("jobText").addEventListener("input",e=>{try{localStorage.setItem("cv-job",e.target.value)}catch(_){}renderAts()});

function refresh(writeJson){
  preview.innerHTML=renderCV(currentData);
  updatePreviewLayout();
  $("onePage").checked=currentData.onePage!==false;
  $("showUrls").checked=!!currentData.showUrls;
  document.querySelectorAll("#docSw .lang-btn").forEach(b=>b.classList.toggle("on",b.dataset.doc===docMode));
  document.querySelectorAll("#scopeSw .lang-btn").forEach(b=>b.classList.toggle("on",b.dataset.scope===pdfScope));
  const ti=$("docTitleInput");
  if(document.activeElement!==ti)ti.value=fileBase(currentData);
  $("docTitleBar").title=t("docTitleHint");
  document.title=fileBase(currentData);
  const src=photoSrc(currentData);
  $("photoThumb").innerHTML=src?`<img src="${esc(src)}" alt="" referrerpolicy="no-referrer" style="${imgStyle(currentData)}">`:`<span>${esc(t("photoNone"))}</span>`;
  $("headPhoto").innerHTML=src?`<img src="${esc(src)}" alt="" referrerpolicy="no-referrer" style="width:100%;height:100%;object-fit:cover">`:CAMERA_SVG;
  $("btnPhotoDel").disabled=!src;
  const pu=$("photoUrl");
  if(document.activeElement!==pu)pu.value=/^data:/i.test(currentData.avatarUrl||"")?"":(currentData.avatarUrl||"");
  $("avatarShape").value=currentData.avatarShape==="square"?"square":"round";
  $("avatarSide").value=currentData.avatarSide==="left"?"left":"right";
  $("avSize").value=Math.round(avkOf(currentData)*100);$("vAvSize").textContent=Math.round(avkOf(currentData)*100)+" %";
  $("avZoom").value=zoomOf(currentData);$("vAvZoom").textContent=zoomOf(currentData)+" %";
  $("avPos").value=posOf(currentData);$("vPos").textContent=posOf(currentData)+" %";
  const ed=numOr(currentData.avatarEdge,styleOf(currentData).margin), gp=numOr(currentData.avatarGap,3);
  $("avEdge").value=ed;$("vAvEdge").textContent=ed+" mm";$("avGap").value=gp;$("vAvGap").textContent=gp+" mm";
  if(writeJson){currentData=ensureSchema(currentData);setJson(JSON.stringify(currentData,null,2));}
  const s=styleOf(currentData);
  CTRL.forEach(([id,k])=>{$(id).value=s[k]});
  $("accentInput").value=accentOf(currentData);
  const lc=v=>String(v||"").toLowerCase();
  document.querySelectorAll("#palettes .pal").forEach(b=>b.classList.toggle("on",lc(b.dataset.a)===lc(accentOf(currentData))&&lc(b.dataset.b)===lc(s.band)));
  document.querySelectorAll("#textPalettes .pal").forEach(b=>b.classList.toggle("on",lc(b.dataset.i)===lc(s.ink)&&lc(b.dataset.t)===lc(s.text)));
  $("vSize").textContent=s.size+" px";$("vSpace").textContent="×"+Number(s.space).toFixed(2);$("vMargin").textContent=s.margin+" mm";
  $("cvLangSel").value=cvLang(currentData);
  buildChecks();
  buildOrder();
  document.querySelectorAll("#themePicker .theme-btn").forEach(b=>b.classList.toggle("active",b.dataset.theme===themeOf(currentData)));
  document.querySelectorAll("#letterPicker .theme-btn").forEach(b=>b.classList.toggle("active",b.dataset.ld===letterDesignOf(currentData)));
  document.querySelectorAll("[data-for]").forEach(el=>{el.hidden=el.dataset.for!==docMode});
  scheduleThumbs();
  $("favicon").href=faviconUrl(accentOf(currentData));
  updateFoldLabels();
  renderAts();
  histSched();
}

const jsonHl=$("jsonHl");
const e2=s=>s.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;");
const jsonRe=/("(?:\\.|[^"\\])*")(\s*:)?|\b(?:true|false|null)\b|-?\d+(?:\.\d+)?(?:[eE][+-]?\d+)?|[{}\[\]]/g;
function hlLine(text,stack){
  jsonRe.lastIndex=0;
  let out="",last=0,m;
  while((m=jsonRe.exec(text))){
    out+=e2(text.slice(last,m.index));
    const token=m[0];
    if(m[1]!==undefined){
      if(m[2]){
        const level=Math.max(0,stack.filter(c=>c==="{").length-1)%5;
        out+=`<span class="jk jk${level}">${e2(m[1])}</span>`+e2(m[2]);
      }else out+=`<span class="js">${e2(m[1])}</span>`;
    }else if(/^[{}\[\]]$/.test(token)){
      if(token==="{"||token==="[")stack.push(token);else stack.pop();
      out+=token;
    }else out+=`<span class="${/^-?\d/.test(token)?"jn":"jb"}">${token}</span>`;
    last=jsonRe.lastIndex;
  }
  return out+e2(text.slice(last));
}

const folds=new Map();
let foldId=0, curTab="json";
const FOLD_MK=/\/\*#(\d+) \.\.\. \d+\*\//;
const FOLD_MK_G=/\/\*#(\d+) \.\.\. \d+\*\//g;
function expandText(s){
  let prev;
  do{prev=s;s=s.replace(FOLD_MK_G,(m,i)=>folds.has(+i)?folds.get(+i):m)}while(s!==prev);
  return s;
}
const fullJson=()=>folds.size?expandText(jsonInput.value):jsonInput.value;
function foldRanges(text){
  const stack=[],res=new Map();
  text.split("\n").forEach((ln,i)=>{
    jsonRe.lastIndex=0;let m;
    while((m=jsonRe.exec(ln))){
      if(m[1]!==undefined)continue;
      const tk=m[0];
      if(tk==="{"||tk==="[")stack.push({line:i,col:m.index,depth:stack.length});
      else if(tk==="}"||tk==="]"){
        const o=stack.pop();
        if(o&&o.line<i){const ex=res.get(o.line);if(!ex||ex.openCol>o.col)res.set(o.line,{endLine:i,openCol:o.col,closeCol:m.index,depth:o.depth})}
      }
    }
  });
  return res;
}
function doFold(lines,i,r){
  const id=++foldId;
  folds.set(id,[lines[i].slice(r.openCol+1),...lines.slice(i+1,r.endLine),lines[r.endLine].slice(0,r.closeCol)].join("\n"));
  const repl=lines[i].slice(0,r.openCol+1)+`/*#${id} ... ${r.endLine-i-1}*/`+lines[r.endLine].slice(r.closeCol);
  lines.splice(i,r.endLine-i+1,repl);
}
function buildGutter(){
  const lines=jsonInput.value.split("\n"),rg=foldRanges(jsonInput.value);
  $("jsonGutterIn").innerHTML=lines.map((ln,i)=>
    FOLD_MK.test(ln)?`<div class="fgr col" data-l="${i}">▸</div>`
    :rg.has(i)?`<div class="fgr" data-l="${i}">▾</div>`
    :`<div class="fgr"></div>`).join("")+`<div class="fgr"></div>`;
}
function toggleFoldLine(i){
  const st=jsonInput.scrollTop,text=jsonInput.value,lines=text.split("\n"),mm=lines[i]&&lines[i].match(FOLD_MK);
  if(mm){
    const id=+mm[1];
    lines[i]=lines[i].replace(FOLD_MK,()=>folds.has(id)?folds.get(id):"");
    folds.delete(id);
  }else{
    const r=foldRanges(text).get(i);if(!r)return;
    doFold(lines,i,r);
  }
  jsonInput.value=lines.join("\n");hlUpdate();jsonInput.scrollTop=st;syncHl();
}
function toggleJsonFold(){
  if(folds.size){const full=fullJson();folds.clear();jsonInput.value=full}
  else{
    const text=jsonInput.value,lines=text.split("\n");
    [...foldRanges(text).entries()].filter(([,r])=>r.depth===1).sort((a,b)=>b[0]-a[0]).forEach(([i,r])=>doFold(lines,i,r));
    jsonInput.value=lines.join("\n");
  }
  hlUpdate();
}
$("jsonGutter").addEventListener("mousedown",e=>{
  const r=e.target.closest("[data-l]");if(!r)return;
  e.preventDefault();toggleFoldLine(+r.dataset.l);
});
function hlJson(text){
  const stack=[];
  const rows=text.split("\n").map((ln,i)=>{
    const mm=ln.match(FOLD_MK);
    const h=(mm
      ?hlLine(ln.slice(0,mm.index),stack)+`<span class="jfold">${e2(mm[0])}</span>`+hlLine(ln.slice(mm.index+mm[0].length),stack)
      :hlLine(ln,stack))||" ";
    return (jsonErr&&jsonErr.line===i+1)?`<span class="jl-err">${h}</span>`:h;
  });
  return rows.join("\n")+"\n ";
}
function syncHl(){jsonHl.scrollTop=jsonInput.scrollTop;jsonHl.scrollLeft=jsonInput.scrollLeft;$("jsonGutter").scrollTop=jsonInput.scrollTop}
function hlUpdate(){jsonHl.innerHTML=hlJson(jsonInput.value);buildGutter();syncHl();updateFoldLabels()}
function setJson(v){folds.clear();jsonInput.value=v;hlUpdate()}
jsonInput.addEventListener("scroll",syncHl);

const indexOfLC=(text,l,c)=>{const ls=text.split("\n");let i=0;for(let k=0;k<l-1&&k<ls.length;k++)i+=ls[k].length+1;return i+c-1};
const lcOfIndex=(text,i)=>{const b=text.slice(0,i).split("\n");return [b.length,b[b.length-1].length+1]};
function parseJsonError(text,err){
  const message=String(err&&err.message||err);
  const lc=message.match(/line (\d+) column (\d+)/), pm=message.match(/position (\d+)/);
  let idx=pm?+pm[1]:lc?indexOfLC(text,+lc[1],+lc[2]):-1, trailing=false;
  if(idx>=0&&/[}\]]/.test(text[idx]||"")){
    let j=idx-1;while(j>=0&&/\s/.test(text[j]))j--;
    if(j>=0&&text[j]===","){idx=j;trailing=true}
  }
  const [line,col]=idx>=0?lcOfIndex(text,idx):[0,0];
  return {message,line,col,trailing};
}
function renderErr(){
  document.querySelectorAll(".jerr-banner").forEach(b=>{
    b.hidden=!jsonErr;
    if(!jsonErr)return;
    const where=jsonErr.line?t("jerr.line",{l:jsonErr.line,c:jsonErr.col}):"";
    b.innerHTML=`<div class="jerr-top"><strong>${esc(t("jerr.title"))}</strong>${where?`<span>${esc(where)}</span>`:""}</div><div class="jerr-msg">${esc(jsonErr.message)}</div>${jsonErr.trailing?`<div class="jerr-cause">${esc(t("jerr.trailing"))}</div>`:""}<div class="jerr-actions"><button type="button" data-goto="err">${esc(t("jerr.go"))}</button></div><div class="jerr-hint">${esc(t("jerr.hint"))}</div>`;
  });
  document.body.classList.toggle("has-jerr",!!jsonErr);
}
document.addEventListener("click",e=>{
  const b=e.target.closest&&e.target.closest("[data-goto=err]"); if(!b||!jsonErr)return;
  if(innerWidth<=960)setView("edit");
  setTab("json");
  const lines=jsonInput.value.split("\n"), ln=Math.max(1,Math.min(lines.length,jsonErr.line||1));
  let start=0; for(let i=0;i<ln-1;i++)start+=lines[i].length+1;
  const end=start+lines[ln-1].length;
  jsonInput.focus();jsonInput.setSelectionRange(start,end);
  const lh=parseFloat(getComputedStyle(jsonInput).lineHeight)||21;
  jsonInput.scrollTop=Math.max(0,(ln-4)*lh);
  syncHl();
});
let debounceTimer;
jsonInput.addEventListener("input",()=>{
  jsonErr=null;hlUpdate();
  clearTimeout(debounceTimer);
  debounceTimer=setTimeout(()=>{
    const previous=currentData;
    try{
      const parsed=JSON.parse(fullJson());
      if(!parsed||typeof parsed!=="object"||Array.isArray(parsed))throw new Error(t("err.notObject"));
      currentData=parsed;
      refresh(false);
      jsonErr=null;renderErr();hlUpdate();dirtyPaths.clear();buildForm();setStatus(t("st.updated"),false);
    }catch(err){
      currentData=previous;
      if(folds.size){const full=fullJson();folds.clear();jsonInput.value=full}
      jsonErr=parseJsonError(jsonInput.value,err);
      renderErr();hlUpdate();setStatus(t("st.jsonError",{m:jsonErr.message}),true);
    }
  },300);
});

$("btnCopy").onclick=async()=>{
  const html=buildStandaloneHtml(currentData);
  try{await navigator.clipboard.writeText(html);setStatus(t("st.htmlCopied"),false)}
  catch(e){const ta=document.createElement("textarea");ta.value=html;ta.style.cssText="position:fixed;opacity:0";document.body.appendChild(ta);ta.select();document.execCommand("copy");ta.remove();setStatus(t("st.htmlCopied"),false)}
};
$("btnDownload").onclick=()=>{
  const a=document.createElement("a");
  a.href=URL.createObjectURL(new Blob([buildStandaloneHtml(currentData)],{type:"text/html"}));
  a.download=fileBase(currentData)+".html";a.click();
  setTimeout(()=>URL.revokeObjectURL(a.href),1000);setStatus(t("st.htmlDownloaded"),false);
};
$("btnPrint").onclick=()=>{setStatus(t("st.print"),false);window.print()};

const MM=96/25.4;
const PDF_W=210, PDF_H=297;
const WIN_ANSI_CLASS="\\u0020-\\u007E\\u00A0-\\u00FF\\u0152\\u0153\\u0160\\u0161\\u0178\\u017D\\u017E\\u0192\\u02C6\\u02DC\\u2013\\u2014\\u2018\\u2019\\u201A\\u201C\\u201D\\u201E\\u2020\\u2021\\u2022\\u2026\\u2030\\u2039\\u203A\\u20AC\\u2122";
const WIN_ANSI_KEEP=new RegExp(`[${WIN_ANSI_CLASS}]`);
const WIN_ANSI_DROP=new RegExp(`[^${WIN_ANSI_CLASS}]`,"g");
const ATOM_SELECTOR=".entry,.formation-entry,.skill,.side-item,.stats,.m-head,.lt-from,.lt-rec,.lt-date,.lt-subj,.lt-body p,.lt-sign";
const HEADING_SELECTOR=".section-title,.side-label";
const PDFJS_URL="https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.min.js";
const PDFJS_WORKER_URL="https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js";
const MIN_ORDER_RATIO=.98;

const toWinAnsi=s=>[...s].map(ch=>WIN_ANSI_KEEP.test(ch)?ch:ch.normalize("NFD").replace(/[\u0300-\u036f]/g,"")).join("").replace(WIN_ANSI_DROP,"");
const normWord=s=>String(s).toLowerCase().replace(/[^\p{L}\p{N}]/gu,"");
const applyTransform=(s,mode)=>mode==="uppercase"?s.toUpperCase():mode==="lowercase"?s.toLowerCase():s;

function collectLayer(doc){
  const words=[],links=[],win=doc.defaultView,walker=doc.createTreeWalker(doc.body,NodeFilter.SHOW_TEXT),range=doc.createRange();
  let node;
  while((node=walker.nextNode())){
    const text=node.nodeValue;
    if(!text.trim()||!node.parentElement)continue;
    const style=win.getComputedStyle(node.parentElement);
    if(style.visibility==="hidden"||style.display==="none")continue;
    const pattern=/\S+/g;
    let match;
    while((match=pattern.exec(text))){
      range.setStart(node,match.index);
      range.setEnd(node,match.index+match[0].length);
      const box=range.getClientRects()[0];
      if(!box||!box.width)continue;
      const raw=applyTransform(match[0],style.textTransform);
      const printable=toWinAnsi(raw);
      if(!printable)continue;
      words.push({s:printable,raw,x:box.left,top:box.top,bottom:box.bottom,w:box.width,fs:parseFloat(style.fontSize)||12,bold:parseInt(style.fontWeight,10)>=600});
    }
  }
  doc.querySelectorAll("a[href]").forEach(a=>{
    const href=a.getAttribute("href")||"";
    if(!/^(https?:|mailto:|tel:)/i.test(href))return;
    Array.from(a.getClientRects()).forEach(box=>{
      if(box.width>1&&box.height>1)links.push({url:href,x:box.left,top:box.top,w:box.width,h:box.height});
    });
  });
  return {words,links};
}

function addLayer(pdf,layer,mmPerCss,from,to){
  const ptPerMm=72/25.4;
  layer.words.forEach(word=>{
    const middle=(word.top+word.bottom)/2;
    if(middle<from||middle>=to)return;
    pdf.setFont("helvetica",word.bold?"bold":"normal");
    pdf.setFontSize(word.fs*mmPerCss*ptPerMm);
    const natural=pdf.getTextWidth(word.s);
    const charSpace=word.s.length>1?(word.w*mmPerCss-natural)/(word.s.length-1):0;
    pdf.text(word.s+" ",word.x*mmPerCss,(word.bottom-from)*mmPerCss,{baseline:"bottom",renderingMode:"invisible",charSpace});
  });
  layer.links.forEach(link=>{
    const middle=link.top+link.h/2;
    if(middle<from||middle>=to)return;
    pdf.link(link.x*mmPerCss,(link.top-from)*mmPerCss,link.w*mmPerCss,link.h*mmPerCss,{url:link.url});
  });
}

function collectAtoms(doc){
  const origin=doc.documentElement.getBoundingClientRect().top;
  const span=(first,last)=>[first.getBoundingClientRect().top-origin,last.getBoundingClientRect().bottom-origin];
  const blocks=[...doc.querySelectorAll(ATOM_SELECTOR)].map(el=>span(el,el));
  const headings=[...doc.querySelectorAll(HEADING_SELECTOR)].map(el=>{
    const next=el.nextElementSibling;
    return span(el,next?(next.firstElementChild||next):el);
  });
  return blocks.concat(headings);
}

function nextCut(atoms,from,pageHeight,minAdvance,pad){
  const limit=from+pageHeight;
  let cut=limit,moved=true;
  while(moved){
    moved=false;
    for(const [top,bottom] of atoms){
      if(top<cut-.5&&bottom>cut+.5&&top>from+minAdvance){cut=top;moved=true}
    }
  }
  if(cut===limit)return cut;
  const above=atoms.reduce((max,[,bottom])=>bottom<=cut+.5?Math.max(max,bottom):max,from);
  return cut-Math.min(Math.max(0,cut-above),pad);
}

function pageCuts(atoms,totalHeight,pageHeight,pad){
  const cuts=[0],minAdvance=pageHeight*.25;
  while(totalHeight-cuts[cuts.length-1]>pageHeight+2){
    cuts.push(nextCut(atoms,cuts[cuts.length-1],pageHeight,minAdvance,pad));
  }
  cuts.push(totalHeight);
  return cuts;
}

function wordDiff(expected,actual){
  const pool=new Map();
  actual.forEach(w=>pool.set(w,(pool.get(w)||0)+1));
  const missing=[];
  expected.forEach(w=>{
    const left=pool.get(w)||0;
    if(left)pool.set(w,left-1);else missing.push(w);
  });
  return missing;
}

function lcsLength(a,b){
  let previous=new Uint16Array(b.length+1);
  for(let i=1;i<=a.length;i++){
    const row=new Uint16Array(b.length+1);
    for(let j=1;j<=b.length;j++)row[j]=a[i-1]===b[j-1]?previous[j-1]+1:Math.max(previous[j],row[j-1]);
    previous=row;
  }
  return previous[b.length];
}

function loadPdfJs(){
  if(window.pdfjsLib)return Promise.resolve(window.pdfjsLib);
  return new Promise((resolve,reject)=>{
    const script=document.createElement("script");
    script.src=PDFJS_URL;
    script.onload=()=>{window.pdfjsLib.GlobalWorkerOptions.workerSrc=PDFJS_WORKER_URL;resolve(window.pdfjsLib)};
    script.onerror=()=>reject(new Error("pdfjs"));
    document.head.appendChild(script);
  });
}

async function extractPdfWords(blob){
  const lib=await loadPdfJs();
  const pdf=await lib.getDocument({data:await blob.arrayBuffer()}).promise;
  const words=[];
  for(let n=1;n<=pdf.numPages;n++){
    const content=await (await pdf.getPage(n)).getTextContent();
    content.items.forEach(item=>words.push(...item.str.split(/\s+/).filter(Boolean)));
  }
  return words;
}

async function verifyPdfText(blob,layer){
  const expected=layer.words.map(w=>normWord(w.raw)).filter(Boolean);
  const actual=(await extractPdfWords(blob)).map(normWord).filter(Boolean);
  const missing=wordDiff(expected,actual);
  const order=expected.length?lcsLength(expected,actual)/expected.length:1;
  return {total:expected.length,missing,order};
}

function reportVerification(name,pages,report){
  const order=Math.round(report.order*100);
  if(!report.missing.length&&report.order>=MIN_ORDER_RATIO){
    setStatus(t("st.pdfVerified",{n:name,p:pages,w:report.total,o:order}),false);
    return;
  }
  const sample=[...new Set(report.missing)].slice(0,5).join(", ");
  const message=t("st.pdfVerifyWarn",{n:report.missing.length,l:sample||"–",o:order});
  setStatus(message,true);
  showToast(message,6000);
}

let urlPhotoCache={u:"",d:""};
let savedCvId=null;
async function pdfPhoto(){
  if(photoData)return photoData;
  const u=(currentData.avatarUrl||"").trim();
  if(!/^https?:\/\//i.test(u))return /^data:image\//i.test(u)?u:"";
  if(urlPhotoCache.u===u&&urlPhotoCache.d)return urlPhotoCache.d;
  try{
    const r=await fetch(u,{mode:"cors"});
    if(!r.ok)throw new Error("http");
    const b=await r.blob();
    const d=await new Promise((res,rej)=>{const f=new FileReader();f.onload=()=>res(f.result);f.onerror=rej;f.readAsDataURL(b)});
    urlPhotoCache={u,d};
    return d;
  }catch(e){showToast(t("st.pdfPhotoFail"),5500);return ""}
}

async function renderPdfPart(mode,photo){
  return withModeAsync(mode, async () => {
    const holder=document.createElement("iframe");
    holder.setAttribute("sandbox","allow-same-origin");
    holder.setAttribute("aria-hidden","true");
    holder.style.cssText=`position:fixed;left:-20000px;top:0;border:0;width:${Math.ceil(PDF_W*MM)}px;height:10px`;
    let html;
    pdfPhotoOverride=photo;
    try{ html=buildStandaloneHtml(currentData,true); }finally{ pdfPhotoOverride=null; }
    try{
      await new Promise((res,rej)=>{holder.onload=res;holder.onerror=rej;holder.srcdoc=html;document.body.appendChild(holder)});
      const doc=holder.contentDocument;
      if(doc.fonts&&doc.fonts.ready)await doc.fonts.ready;
      await Promise.all(Array.from(doc.images).map(i=>i.decode?i.decode().catch(()=>{}):Promise.resolve()));
      const k=fitPage(doc.querySelector(".page"),onePageOn());
      const Wn=Math.ceil(PAGE_W_PX/k);
      holder.style.width=Wn+"px";
      holder.style.height="10px";
      const H=Math.max(Math.ceil(doc.documentElement.scrollHeight),Math.ceil(doc.body.scrollHeight),20);
      holder.style.height=H+"px";
      const layer=collectLayer(doc), atoms=collectAtoms(doc);
      const scale=Math.max(1,Math.min(2,30000/H));
      const canvas=await window.html2canvas(doc.documentElement,{scale,backgroundColor:"#ffffff",width:Wn,height:H,windowWidth:Wn,windowHeight:H,useCORS:true,logging:false});
      const mmPerCss=PDF_W/Wn, pageCss=PDF_H/mmPerCss;
      const cuts=pageCuts(atoms,H,pageCss,styleOf(currentData).margin*MM*.6);
      return {canvas,layer,cuts,scale,mmPerCss,pageCss};
    }finally{
      if(holder.parentNode)holder.parentNode.removeChild(holder);
    }
  });
}

async function exportPdf(download=true){
  const button=$("btnPdf");
  button.disabled=true;
  setStatus(t("st.pdfBuilding"),false);
  try{
    if(!window.html2canvas||!window.jspdf)throw new Error(t("st.pdfLibs"));
    const modes=pdfScope==="both"?["cv","letter"]:[scopeMode()];
    if(modes.includes("letter")&&!currentData.letter)currentData.letter=clone(LETTER_TPL[cvLang(currentData)]);
    const photo=await pdfPhoto();
    const parts=[];
    for(const mode of modes)parts.push(await renderPdfPart(mode,mode==="cv"?photo:""));
    const pdf=new window.jspdf.jsPDF({unit:"mm",format:[PDF_W,PDF_H],orientation:"portrait",compress:true});
    pdf.setProperties({title:withMode(scopeMode(),()=>docTitle(currentData)),author:FIXED.fullName});
    const layer={words:[],links:[]};
    let pageCount=0;
    parts.forEach(part=>{
      const {canvas,cuts,scale,pageCss,mmPerCss}=part;
      const pageWidth=canvas.width, pageHeight=Math.round(pageCss*scale);
      for(let i=0;i<cuts.length-1;i++){
        const sourceTop=Math.round(cuts[i]*scale);
        const sliceHeight=Math.max(1,Math.min(pageHeight,canvas.height-sourceTop,Math.round((cuts[i+1]-cuts[i])*scale)));
        const page=document.createElement("canvas");
        page.width=pageWidth;
        page.height=pageHeight;
        const context=page.getContext("2d");
        context.fillStyle="#ffffff";
        context.fillRect(0,0,pageWidth,pageHeight);
        context.drawImage(canvas,0,sourceTop,pageWidth,sliceHeight,0,0,pageWidth,sliceHeight);
        if(sliceHeight<pageHeight)context.drawImage(canvas,0,sourceTop+sliceHeight-1,pageWidth,1,0,sliceHeight,pageWidth,pageHeight-sliceHeight);
        if(pageCount++)pdf.addPage([PDF_W,PDF_H],"portrait");
        pdf.addImage(page.toDataURL("image/jpeg",.95),"JPEG",0,0,PDF_W,PDF_H,undefined,"FAST");
        addLayer(pdf,part.layer,mmPerCss,cuts[i],cuts[i+1]);
      }
      layer.words.push(...part.layer.words);
      layer.links.push(...part.layer.links);
    });
    const pageLabel=pageCount+" "+t(pageCount>1?"pageMany":"pageOne");
    const name=fileBase(currentData)+".pdf", blob=pdf.output("blob");

    if(download){
      const link=document.createElement("a");
      link.href=URL.createObjectURL(blob);
      link.download=name;
      link.style.display="none";
      document.body.appendChild(link);
      link.click();
      link.remove();
      setTimeout(()=>URL.revokeObjectURL(link.href),4000);
      setStatus(t("st.pdfReady",{n:name,p:pageLabel}),false);
      verifyPdfText(blob,layer).then(report=>reportVerification(name,pageLabel,report)).catch(()=>setStatus(t("st.pdfVerifyOff",{n:name,p:pageLabel}),false));
    }

    return {blob,name,photo};
  }catch(err){
    const message=err&&err.message?err.message:t("st.pdfFail");
    setStatus("❌ "+message,true);
    showToast("❌ "+message,4000);
    return null;
  }finally{
    pdfPhotoOverride=null;
    button.disabled=false;
  }
}
$("btnPdf").onclick=()=>exportPdf();
$("btnSaveDb").addEventListener("click",async()=>{
  const button=$("btnSaveDb");
  if(button.disabled)return;

  const titleInput=$("docTitleInput");
  const langSelect=$("cvLangSel");
  button.disabled=true;

  try{
    const pdf=await exportPdf(false);
    if(!pdf)throw new Error(t("st.pdfFail"));
    if((photoData||has(currentData.avatarUrl))&&!pdf.photo)throw new Error(t("st.pdfPhotoFail"));
    setStatus("Uploading CV files to MinIO...",false);

    const form=new FormData();
    const data=clone(currentData);
    data.avatarUrl="";
    form.append("title",(titleInput&&titleInput.value.trim())||"CV");
    form.append("lang",langSelect?langSelect.value:"fr");
    form.append("data",JSON.stringify(data));
    form.append("pdf",pdf.blob,pdf.name);

    if(pdf.photo){
      const photoBlob=await (await fetch(pdf.photo)).blob();
      const extension=photoBlob.type==="image/png"?"png":photoBlob.type==="image/webp"?"webp":"jpg";
      form.append("photo",photoBlob,`photo.${extension}`);
    }

    if(savedCvId)form.append("id",String(savedCvId));
    const csrfToken=document.querySelector('meta[name="csrf-token"]').content;
    const response=await fetch("/cvs",{
      method:"POST",
      headers:{"Accept":"application/json","X-CSRF-TOKEN":csrfToken},
      body:form
    });
    const isJson=(response.headers.get("content-type")||"").includes("application/json");
    const result=isJson?await response.json():{};

    if(!response.ok||!isJson){
      const validationErrors=result.errors?Object.values(result.errors).flat().join(" "):"";
      const message=response.redirected
        ?"Your session expired. Log in again before saving."
        :validationErrors||result.message||`Save failed (${response.status}).`;
      throw new Error(message);
    }

    savedCvId=result.id;
    currentData.avatarUrl=result.photo_url||"";
    refresh(true);
    button.textContent="✓";
    button.title=result.warning||`Saved to MinIO (#${result.id})`;
    setStatus(result.warning||"CV and files saved to MinIO.",Boolean(result.warning));
    setTimeout(()=>{button.textContent="💾";button.title="Save CV to MinIO"},2500);
  }catch(error){
    const message=error&&error.message?error.message:"Unable to save the CV to MinIO.";
    button.textContent="✕";
    button.title=message;
    setStatus("❌ "+message,true);
    showToast("❌ "+message,6000);
    setTimeout(()=>{button.textContent="💾";button.title="Save CV to MinIO"},6000);
  }finally{
    button.disabled=false;
  }
});
$("docTitleInput").addEventListener("input",e=>{currentData[fileKey()]=e.target.value;refresh(true)});
$("docTitleInput").addEventListener("blur",()=>{$("docTitleInput").value=fileBase(currentData)});
$("btnTitleAuto").onclick=()=>{delete currentData[fileKey()];refresh(true)};

const openForm=new Set();
const dirtyPaths=new Set();
const LISTS={
  stats:{t:()=>({value:"",label:""})},
  experience:{h:"exp:",t:()=>({date:"",title:"",org:"",bullets:[],tags:[]})},
  projects:{h:"proj:",t:()=>({name:"",date:"",bullets:[],tags:[],url:"",linkLabel:""})},
  skills:{h:"skill:",t:()=>({name:"",value:""})},
  formation:{h:"form:",t:()=>({year:"",title:"",school:""})},
  softSkills:{h:"soft:",t:()=>""},
  languages:{h:"lang:",t:()=>({name:"",level:""})},
  certifications:{h:"cert:",t:()=>({year:"",title:"",issuer:""})},
  interests:{h:"int:",t:()=>""},
  extra:{h:"info:",t:()=>""},
  links:{h:"link:",t:()=>({label:"",url:""})}
};
const getP=(o,p)=>p.split(".").reduce((a,k)=>a==null?undefined:a[k],o);
function setP(o,p,v){const ks=p.split(".");let a=o;ks.slice(0,-1).forEach((k,i)=>{if(a[k]==null||typeof a[k]!=="object")a[k]=/^\d+$/.test(ks[i+1])?[]:{};a=a[k]});a[ks[ks.length-1]]=v}
function fIn(label,path,kind,rows){
  const v=getP(currentData,path);
  const val=kind==="lines"?arr(v).join("\n"):kind==="csv"?arr(v).join(", "):(v??"");
  const el=(kind==="area"||kind==="lines")
    ?`<textarea data-p="${esc(path)}" data-k="${kind}" rows="${rows||4}">${esc(val)}</textarea>`
    :`<input type="text" data-p="${esc(path)}" data-k="${kind||"text"}" value="${esc(val)}">`;
  return `<label class="fe-f"><span>${labHtml(label)}</span><div class="fe-in">${el}<button type="button" class="fe-ok${dirtyPaths.has(path)?" dirty":""}" data-act="ok" title="${esc(t("okTitle"))}">✓</button></div></label>`;
}
const fSec=(id,body)=>`<details class="fe-sec" data-g="${id}" ${openForm.has(id)?"open":""}><summary>${esc(t("fs."+id))}</summary><div class="fe-body">${body}</div></details>`;
const fTwo=(a,b)=>`<div class="fe-row2">${a}${b}</div>`;
function fList(key,item){
  const n=arr(currentData[key]).length;
  return arr(currentData[key]).map((x,i)=>`<div class="fe-item"><div class="fe-item-head"><span>${esc(t("n."+key))} ${i+1}</span><span class="fe-acts"><button type="button" class="fe-del" data-act="mv" data-l="${key}" data-i="${i}" data-d="-1" ${i?"":"disabled"}>↑</button><button type="button" class="fe-del" data-act="mv" data-l="${key}" data-i="${i}" data-d="1" ${i<n-1?"":"disabled"}>↓</button><button type="button" class="fe-del" data-act="del" data-l="${key}" data-i="${i}">${esc(t("del"))}</button></span></div>${item(i)}</div>`).join("")
    +`<button type="button" class="fe-add" data-act="add" data-l="${key}">${esc(t("add."+key))}</button>`;
}
const labHtml=l=>{const m=String(l).match(/^(.*?)\s*\((.+)\)\s*$/);return m?`${esc(m[1])} <small>${esc(m[2])}</small>`:esc(l)};
const fGrp=(label,body)=>`<div class="fe-grp"><div class="fe-grp-t">${esc(label)}</div>${body}</div>`;
function buildLetterForm(){
  const F=(k,kind,r)=>fIn(t("f.l."+k),"letter."+k,kind,r);
  return fSec("letter",
    fGrp(t("fg.recipient"),F("recipient")+F("company")+F("address"))
   +fGrp(t("fg.content"),fTwo(F("city"),F("date"))+F("subject")+F("greeting")+F("body","area",14))
   +fGrp(t("fg.closing"),F("closing")+F("signature")));
}
function buildForm(){
  const sc=formEl.scrollTop;
  if(docMode==="letter"){formEl.innerHTML=buildLetterForm();formEl.scrollTop=sc;updateFoldLabels();return}
  const extraContact=Object.keys(contactObj(currentData)).filter(k=>!BASE_CONTACT.includes(k));
  formEl.innerHTML=[
    fSec("identity",fIn(t("f.position"),"position","text")+fIn(t("f.company"),"company","text")+fIn(t("f.role"),"role","text")+fIn(t("f.availability"),"availability","text")),
    fSec("contact",BASE_CONTACT.map(k=>fIn(contactName(k,uiLang),"contact."+k,"text")).join("")
      +extraContact.map(k=>`<div class="fe-extra">${fIn(contactName(k,uiLang),"contact."+k,"text")}<button type="button" class="fe-del" data-act="delc" data-k="${esc(k)}">${esc(t("del"))}</button></div>`).join("")
      +`<div class="fe-extra"><input type="text" id="newContactKey" placeholder="${esc(t("f.newContact"))}" autocomplete="off"><button type="button" class="fe-add" data-act="addc">${esc(t("f.add"))}</button></div>`),
    fSec("profile",fIn(t("f.profileText"),"profile","area",7)),
    fSec("stats",fList("stats",i=>fTwo(fIn(t("f.value"),`stats.${i}.value`,"text"),fIn(t("f.caption"),`stats.${i}.label`,"text")))),
    fSec("experience",fList("experience",i=>fTwo(fIn(t("f.date"),`experience.${i}.date`,"text"),fIn(t("f.jobTitle"),`experience.${i}.title`,"text"))+fIn(t("f.org"),`experience.${i}.org`,"text")+fIn(t("f.missions"),`experience.${i}.bullets`,"lines",5)+fIn(t("f.tech"),`experience.${i}.tags`,"csv"))),
    fSec("projects",fList("projects",i=>fTwo(fIn(t("f.projName"),`projects.${i}.name`,"text"),fIn(t("f.date"),`projects.${i}.date`,"text"))+fIn(t("f.projPoints"),`projects.${i}.bullets`,"lines",4)+fIn(t("f.tech"),`projects.${i}.tags`,"csv")+fIn(t("f.projUrl"),`projects.${i}.url`,"text")+fIn(t("f.projLinkLabel"),`projects.${i}.linkLabel`,"text"))),
    fSec("skills",fList("skills",i=>fIn(t("f.skillCat"),`skills.${i}.name`,"text")+fIn(t("f.detail"),`skills.${i}.value`,"area",2))),
    fSec("formation",fList("formation",i=>fTwo(fIn(t("f.year"),`formation.${i}.year`,"text"),fIn(t("f.degree"),`formation.${i}.title`,"text"))+fIn(t("f.school"),`formation.${i}.school`,"text"))),
    fSec("soft",fList("softSkills",i=>fIn(t("f.quality"),`softSkills.${i}`,"text"))),
    fSec("languages",fList("languages",i=>fTwo(fIn(t("f.language"),`languages.${i}.name`,"text"),fIn(t("f.level"),`languages.${i}.level`,"text")))),
    fSec("certifications",fList("certifications",i=>fTwo(fIn(t("f.year"),`certifications.${i}.year`,"text"),fIn(t("f.certTitle"),`certifications.${i}.title`,"text"))+fIn(t("f.issuer"),`certifications.${i}.issuer`,"text"))),
    fSec("interests",fList("interests",i=>fIn(t("f.interest"),`interests.${i}`,"text"))),
    fSec("extra",fList("extra",i=>fIn(t("f.extraItem"),`extra.${i}`,"text"))),
    fSec("links",fList("links",i=>fTwo(fIn(t("f.linkName"),`links.${i}.label`,"text"),fIn(t("f.linkUrl"),`links.${i}.url`,"text"))))
  ].join("");
  formEl.scrollTop=sc;
  updateFoldLabels();
}
formEl.addEventListener("input",e=>{
  const el=e.target,p=el.dataset&&el.dataset.p; if(!p)return;
  let v=el.value;
  if(el.dataset.k==="lines")v=v.split("\n").map(s=>s.trim()).filter(Boolean);
  else if(el.dataset.k==="csv")v=v.split(",").map(s=>s.trim()).filter(Boolean);
  setP(currentData,p,v);
  if(/\.tags$/.test(p) && Array.isArray(v) && v.length && arr(currentData.hide).includes("tags")){
    currentData.hide=arr(currentData.hide).filter(h=>h!=="tags");
    setStatus(t("st.tagsShown"),false);
  }
  if(/^projects\./.test(p) && arr(currentData.hide).includes("projets")){
    currentData.hide=arr(currentData.hide).filter(h=>h!=="projets");
  }
  dirtyPaths.add(p);
  const okb=el.closest(".fe-in")&&el.closest(".fe-in").querySelector(".fe-ok");if(okb)okb.classList.add("dirty");
  refresh(true);
});
formEl.addEventListener("keydown",e=>{
  if(e.key!=="Enter"||e.target.tagName!=="INPUT"||!e.target.dataset.p)return;
  const w=e.target.closest(".fe-in"); if(!w)return;
  e.preventDefault(); const b=w.querySelector(".fe-ok"); if(b)b.click();
});
function dropHide(prefix,i){
  currentData.hide=arr(currentData.hide).filter(h=>h!==prefix+i).map(h=>{
    if(h.startsWith(prefix)){const n=+h.slice(prefix.length);if(isFinite(n)&&n>i)return prefix+(n-1)}
    return h;
  });
}
function swapHide(prefix,i,j){
  currentData.hide=arr(currentData.hide).map(h=>h===prefix+i?prefix+j:h===prefix+j?prefix+i:h);
}

function buildOrder(){
  $("ordList").innerHTML=orderKeys(currentData,DEFAULT_ORDER).map(k=>`<div class="fe-ord" data-k="${k}"><span class="fe-grip">⠿</span><span>${esc(t("sec."+k))}</span></div>`).join("");
  $("cardOrder").hidden=docMode==="letter";
}
let ordDrag=null;
$("ordList").addEventListener("pointerdown",e=>{
  const row=e.target.closest(".fe-ord");
  if(!row||e.button!==0)return;
  e.preventDefault();
  ordDrag={row,id:e.pointerId};
  row.classList.add("drag");
  try{$("ordList").setPointerCapture(e.pointerId)}catch(_){}
});
$("ordList").addEventListener("pointermove",e=>{
  if(!ordDrag||e.pointerId!==ordDrag.id)return;
  const list=$("ordList"),{row}=ordDrag;
  const after=[...list.children].filter(x=>x!==row).find(s=>{const r=s.getBoundingClientRect();return e.clientY<r.top+r.height/2});
  if(after){if(row.nextElementSibling!==after)list.insertBefore(row,after)}
  else if(list.lastElementChild!==row)list.appendChild(row);
  const fr=panelEl.getBoundingClientRect();
  if(e.clientY<fr.top+40)panelEl.scrollTop-=10;else if(e.clientY>fr.bottom-40)panelEl.scrollTop+=10;
});
function endOrdDrag(e){
  if(!ordDrag||e.pointerId!==ordDrag.id)return;
  const {row}=ordDrag;
  ordDrag=null;
  row.classList.remove("drag");
  try{$("ordList").releasePointerCapture(e.pointerId)}catch(_){}
  currentData.order=[...$("ordList").children].map(x=>x.dataset.k);
  refresh(true);
}
$("ordList").addEventListener("pointerup",endOrdDrag);
$("ordList").addEventListener("pointercancel",endOrdDrag);

let previewDrag=null, dragChip=null, suppressClick=false;
const chipEl=()=>{if(!dragChip){dragChip=document.createElement("div");dragChip.className="drag-chip";document.body.appendChild(dragChip)}return dragChip};
function contentY(y){
  const sh=[...pageBox.querySelectorAll(".sheet")];
  let i=sh.findIndex(s=>y<s.getBoundingClientRect().bottom+SHEET_GAP/2); if(i<0)i=sh.length-1;
  const r=sh[i].getBoundingClientRect();
  return y-r.top+sh[0].getBoundingClientRect().top+i*r.height;
}
pageBox.addEventListener("pointerdown",e=>{
  if(docMode!=="cv"||e.button!==0||e.target.closest("a"))return;
  const hit=e.target.closest("[data-sec]"); if(!hit)return;
  const el=preview.querySelector(`[data-sec="${hit.dataset.sec}"]`); if(!el)return;
  previewDrag={el,id:e.pointerId,x:e.clientX,y:e.clientY,active:false};
});
pageBox.addEventListener("pointermove",e=>{
  const s=previewDrag;
  if(!s||e.pointerId!==s.id)return;
  let moved=false;
  if(!s.active){
    if(Math.hypot(e.clientX-s.x,e.clientY-s.y)<6)return;
    s.active=true; moved=true;
    s.el.classList.add("sec-drag"); pageBox.classList.add("dragging");
    const sibs=[...s.el.parentElement.children].filter(x=>x.dataset.sec), me=sibs.indexOf(s.el);
    s.slots=[]; s.cur=null;
    for(let n=0;n<=sibs.length;n++){
      if(n===me||n===me+1)continue;
      const sl=document.createElement("div");
      sl.className="drop-slot"; sl.textContent="⤵ "+t("dropHere");
      if(n<sibs.length)sibs[n].before(sl); else sibs[n-1].after(sl);
      s.slots.push(sl);
    }
    try{preview.setPointerCapture(e.pointerId)}catch(_){}
  }
  const c=chipEl(); c.hidden=false; c.textContent=t("sec."+s.el.dataset.sec); c.style.left=(e.clientX+14)+"px"; c.style.top=(e.clientY+14)+"px";
  const wrap=pageBox.parentElement, fr=wrap.getBoundingClientRect();
  if(e.clientY<fr.top+50)wrap.scrollTop-=12; else if(e.clientY>fr.bottom-50)wrap.scrollTop+=12;
  const cy=contentY(e.clientY);
  let best=null,bd=Infinity;
  s.slots.forEach(sl=>{const r=sl.getBoundingClientRect(),d=Math.abs(cy-(r.top+r.height/2));if(d<bd){bd=d;best=sl}});
  if(best!==s.cur){
    if(s.cur)s.cur.classList.remove("on");
    if(best)best.classList.add("on");
    s.cur=best; moved=true;
  }
  if(moved)updatePreviewLayout();
});
function endPreviewDrag(e){
  const s=previewDrag;
  if(!s||e.pointerId!==s.id)return;
  previewDrag=null;
  if(dragChip)dragChip.hidden=true;
  pageBox.classList.remove("dragging");
  if(!s.active)return;
  suppressClick=true; setTimeout(()=>{suppressClick=false},80);
  const par=s.el.parentElement, keys=[];
  [...par.children].forEach(x=>{
    if(x===s.cur)keys.push(s.el.dataset.sec);
    else if(x!==s.el&&x.dataset.sec)keys.push(x.dataset.sec);
  });
  const dropped=!!s.cur;
  s.slots.forEach(x=>x.remove()); s.el.classList.remove("sec-drag");
  try{preview.releasePointerCapture(e.pointerId)}catch(_){}
  if(dropped){
    const current=orderKeys(currentData,DEFAULT_ORDER);
    const slots=current.map((k,i)=>keys.includes(k)?i:-1).filter(i=>i>=0);
    const next=[...current];
    slots.forEach((slot,n)=>{next[slot]=keys[n]});
    currentData.order=next;
  }
  refresh(true);
}
pageBox.addEventListener("pointerup",endPreviewDrag);
pageBox.addEventListener("pointercancel",endPreviewDrag);

formEl.addEventListener("click",e=>{
  const b=e.target.closest("button[data-act]"); if(!b)return;
  if(b.dataset.act==="ok"){
    histPush();persist();
    const inp=b.closest(".fe-in").querySelector("[data-p]");
    if(inp)dirtyPaths.delete(inp.dataset.p);
    b.classList.remove("dirty");setStatus(t("st.fieldSaved"),false);
    return;
  }
  if(b.dataset.act==="addc"||b.dataset.act==="delc"){
    if(!currentData.contact||typeof currentData.contact!=="object")currentData.contact={};
    if(b.dataset.act==="delc"){const k=b.dataset.k;delete currentData.contact[k];dirtyPaths.delete("contact."+k);currentData.hide=arr(currentData.hide).filter(h=>h!=="c:"+k);buildForm();refresh(true);return}
    const k=$("newContactKey").value.replace(/[.\s]+/g," ").trim();
    if(!k){showToast(t("err.contactName"),2500);return}
    if(k in currentData.contact){showToast(t("err.contactExists"),2500);return}
    currentData.contact[k]="";dirtyPaths.add("contact."+k);buildForm();refresh(true);
    const f=[...formEl.querySelectorAll("[data-p]")].find(i=>i.dataset.p==="contact."+k);if(f)f.focus();
    return;
  }
  const key=b.dataset.l,L=LISTS[key]; if(!L)return;
  if(!Array.isArray(currentData[key]))currentData[key]=[];
  if(b.dataset.act==="mv"){
    const i=+b.dataset.i,j=i+ +b.dataset.d,A=currentData[key];
    if(j<0||j>=A.length)return;
    [A[i],A[j]]=[A[j],A[i]];if(L.h)swapHide(L.h,i,j);
    dirtyPaths.clear();buildForm();refresh(true);return;
  }
  const isAdd=b.dataset.act==="add", g=(b.closest(".fe-sec")||{dataset:{}}).dataset.g;
  if(isAdd)currentData[key].push(L.t());
  else{const i=+b.dataset.i;currentData[key].splice(i,1);if(L.h)dropHide(L.h,i);dirtyPaths.clear()}
  buildForm();refresh(true);
  if(isAdd){
    const last=formEl.querySelector(`.fe-sec[data-g="${g}"]`);
    const item=last&&[...last.querySelectorAll(".fe-item")].pop();
    if(item)item.querySelectorAll("[data-p]").forEach(x=>{dirtyPaths.add(x.dataset.p);const ok=x.closest(".fe-in").querySelector(".fe-ok");if(ok)ok.classList.add("dirty")});
  }
});
formEl.addEventListener("toggle",e=>{
  const g=e.target.dataset&&e.target.dataset.g; if(!g)return;
  e.target.open?openForm.add(g):openForm.delete(g);
},true);

/* ===== Sincronizzazione anteprima ⇄ modulo (sinistra) ⇄ visibilità (destra) ===== */
const SEC2FORM={profil:"profile",experience:"experience",projets:"projects",competences:"skills",formation:"formation",certifs:"certifications",langues:"languages",softskills:"soft",loisirs:"interests",infos:"extra",contact:"contact",links:"links",stats:"stats",identity:"identity",photo:"identity"};
const FORM2VIS={identity:"header",contact:"contact",profile:"sections",stats:"sections",experience:"experience",projects:"projects",skills:"skills",formation:"formation",soft:"soft",languages:"languages",certifications:"certifications",interests:"interests",extra:"extra",links:"links"};
const VIS2FORM={};
Object.entries(FORM2VIS).forEach(([f,v])=>{ if(v!=="sections"&&!VIS2FORM[v])VIS2FORM[v]=f; });
const ITEM_OF={profil:"profil",stats:"stats"};
const mobileNow=()=>innerWidth<=960;
function flash(el){
  if(!el)return;
  el.classList.remove("focus-flash"); void el.offsetWidth; el.classList.add("focus-flash");
  setTimeout(()=>el.classList.remove("focus-flash"),1200);
}
function openLeftSection(formId,exclusive){
  const target=formEl.querySelector(`.fe-sec[data-g="${formId}"]`);
  if(exclusive)openForm.clear();
  openForm.add(formId);
  formEl.querySelectorAll(".fe-sec").forEach(x=>{ if(x===target)x.open=true; else if(exclusive)x.open=false; });
  return target;
}
function openRightGroup(formId,exclusive){
  let v=FORM2VIS[formId];
  if(!v)return null;
  $("cardSections").open=true;
  if(!panelEl.querySelector(`.chk-group[data-g="${v}"]`))v="sections";
  if(exclusive)openGroups.clear();
  openGroups.add(v);
  panelEl.querySelectorAll(".chk-group").forEach(x=>{ if(x.dataset.g===v)x.open=true; else if(exclusive)x.open=false; });
  return panelEl.querySelector(`.chk-group[data-g="${v}"]`);
}
function focusSection(key,opts){
  opts=opts||{};
  if(docMode!=="cv")return;
  const formId=SEC2FORM[key]||key;
  if(opts.fromPreview&&mobileNow())setView("edit");
  setTab("form");
  const fe=openLeftSection(formId,true);
  const grp=openRightGroup(formId,true);
  let rightTarget=grp;
  if(key==="photo"){ const pc=$("cardPhoto"); pc.open=true; rightTarget=pc; }
  const itemKey=ITEM_OF[key];
  const item=itemKey&&grp?grp.querySelector(`input[data-sec="${itemKey}"]`):null;
  setTimeout(()=>{
    if(fe){fe.scrollIntoView({behavior:"smooth",block:"start"});flash(fe)}
    if(rightTarget){rightTarget.scrollIntoView({behavior:"smooth",block:"center"});flash(rightTarget)}
    if(item)flash(item.closest("label"));
  },mobileNow()?420:60);
}
/* clic su un titolo del modulo (sinistra) -> si apre anche il gruppo di visibilità (destra) */
formEl.addEventListener("click",e=>{
  if(docMode!=="cv")return;
  const s=e.target.closest("summary"); if(!s)return;
  const d=s.parentElement; if(!d.classList.contains("fe-sec")||d.open)return;
  const grp=openRightGroup(d.dataset.g,true);
  if(grp)setTimeout(()=>{grp.scrollIntoView({behavior:"smooth",block:"nearest"});flash(grp)},60);
});
/* clic su un gruppo di visibilità (destra) -> si apre anche il modulo corrispondente (sinistra) */
$("sectionChecks").addEventListener("click",e=>{
  if(docMode!=="cv"||curTab!=="form"||e.target.closest("input"))return;
  const s=e.target.closest("summary"); if(!s)return;
  const d=s.parentElement; if(!d.classList.contains("chk-group")||d.open)return;
  const f=VIS2FORM[d.dataset.g]; if(!f)return;
  const fe=openLeftSection(f,true);
  if(fe)setTimeout(()=>{fe.scrollIntoView({behavior:"smooth",block:"nearest"});flash(fe)},60);
});
/* clic nell'anteprima -> si aprono entrambi i lati */
pageBox.addEventListener("click",e=>{
  if(e.target.closest("a"))e.preventDefault();
  if(suppressClick||docMode!=="cv")return;
  const hit=e.target.closest("[data-f],[data-sec]"); if(!hit)return;
  focusSection(hit.dataset.f||hit.dataset.sec,{fromPreview:true});
});

const anyOpen=root=>[...root.querySelectorAll("details")].some(x=>x.open);
function updateFoldLabels(){
  $("btnFold").textContent=t(anyOpen(panelEl)?"foldAll":"unfoldAll");
  $("btnFoldForm").textContent=t(curTab==="json"?(folds.size?"unfoldAll":"foldAll"):(anyOpen(formEl)?"foldAll":"unfoldAll"));
}
function toggleFold(root){
  const open=anyOpen(root);
  root.querySelectorAll("details").forEach(x=>{x.open=!open});
  updateFoldLabels();
}
$("btnFold").onclick=e=>{e.preventDefault();e.stopPropagation();toggleFold(panelEl)};
$("btnFoldForm").onclick=()=>curTab==="json"?toggleJsonFold():toggleFold(formEl);
document.addEventListener("toggle",updateFoldLabels,true);

$("btnHeadFold").onclick=()=>{
  const closed=$("editorHeader").classList.toggle("closed");
  $("btnHeadFold").setAttribute("aria-expanded",String(!closed));
};

function setTab(m){
  curTab=m;
  formEl.hidden=(m!=="form"); $("jsonWrap").hidden=(m!=="json"); $("btnFoldForm").hidden=false;
  ["form","json"].forEach(k=>$("tab_"+k).classList.toggle("active",k===m));
  if(m==="json")hlUpdate();
  updateFoldLabels();
}
["form","json"].forEach(k=>$("tab_"+k).onclick=()=>setTab(k));

const VIEWS=["edit","prev","set"];
function setView(v){
  document.body.dataset.view=v;
  document.body.style.setProperty("--cur",VIEWS.indexOf(v));
  document.querySelectorAll(".mnav button").forEach(b=>b.classList.toggle("on",b.dataset.v===v));
  updatePreviewLayout();
}
document.querySelectorAll(".mnav button").forEach(b=>b.onclick=()=>setView(b.dataset.v));
addEventListener("resize",updatePreviewLayout);
$("btnPdfM").onclick=()=>{if(!$("btnPdf").disabled)exportPdf()};

function applyI18n(){
  document.documentElement.lang=uiLang;
  document.querySelectorAll("[data-i18n]").forEach(el=>{el.textContent=t(el.dataset.i18n)});
  document.querySelectorAll("[data-i18n-title]").forEach(el=>{el.title=t(el.dataset.i18nTitle)});
  document.querySelectorAll("[data-i18n-ph]").forEach(el=>{el.placeholder=t(el.dataset.i18nPh)});
  document.querySelectorAll(".lang-btn[data-lang]").forEach(b=>b.classList.toggle("on",b.dataset.lang===uiLang));
  pageGuides.title=t("pageEnd");
}
function relocalize(){
  applyI18n();
  buildLists();
  buildPresetSel();
  buildForm();
  refresh(false);
  renderErr();
  if(!$("savedModal").hidden)renderSaved();
}
document.querySelectorAll(".lang-btn[data-lang]").forEach(b=>b.onclick=()=>{
  uiLang=b.dataset.lang;
  try{localStorage.setItem("ui-lang",uiLang)}catch(e){}
  relocalize();
  setStatus(t("ready"),false);
});

(function purgeOldPhotos(){
  const a=getSaved();
  const dirty=a.some(x=>x&&(x.photo||(x.data&&/^data:/i.test(x.data.avatarUrl||""))));
  if(!dirty)return;
  putSaved(a.map(x=>{
    if(x){delete x.photo;if(x.data&&/^data:/i.test(x.data.avatarUrl||""))x.data.avatarUrl=""}
    return x;
  }));
})();
try{$("jobText").value=localStorage.getItem("cv-job")||""}catch(e){}

relocalize();
setTab("json");
setView("edit");
refresh(true);
histPush();
setStatus(t("ready"),false);
