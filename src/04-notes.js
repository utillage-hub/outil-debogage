/* =====================================================================
   Notes : création, validation avec version de correction, réouverture
   ===================================================================== */
const OUTIL = { actif: null };       // outil d'annotation en cours (capture, pointer…)
const COMPO = { pieces: [] };        // pièces jointes de la note en cours d'écriture

const aTraiter = () => ST.notes.filter(n => !n.valide);

async function creerNote(texte, via, pieces) {
  texte = String(texte || "").trim(); pieces = pieces || [];
  if (!texte && !pieces.length) return null;
  if (!texte) texte = resumePieces(pieces);
  const n = {
    uid: uid(), at: iso(), ordre: Date.now(), texte, ecran: ecranCourant(), via: via || "texte",
    projet: CFG.projet, version: CFG.version, outil: VERSION_OUTIL,
    valide: null, corrigeeEn: "", rouvertes: [], pieces,
    contexte: PREFS.contexte === false ? null : contexteNote(),
    appareil: navigator.userAgent.slice(0, 160)
  };
  return noteAjouter(n);
}
const titreNote = n => tronquer(String(n.texte || "").split("\n")[0], 90);
async function validerNote(n) {
  await noteModifier(n, { valide: iso(), corrigeeEn: CFG.version || "" });
  histoAjouter({ type: "validation", uids: [n.uid], titres: [titreNote(n)], nb: 1, corrigeeEn: CFG.version || "" });
}
async function annulerValidation(n) {
  await noteModifier(n, { valide: null, corrigeeEn: "" });
  histoAjouter({ type: "annulation", uids: [n.uid], titres: [titreNote(n)], nb: 1 });
}
async function rouvrirNote(n) {
  const r = (n.rouvertes || []).concat([{ at: iso(), version: CFG.version || "", corrigeeEn: n.corrigeeEn || "" }]);
  await noteModifier(n, { valide: null, rouvertes: r });
  histoAjouter({ type: "reouverture", uids: [n.uid], titres: [titreNote(n)], nb: 1 });
}
// Après une copie ou un export : chaque note retient quand elle a été transmise, et l'historique garde le lot
// « copiée » = transmise à Claude par copier-coller ; un export (ZIP, tableau de bord) est noté à part
const copiesDe = n => (n.copies || []).filter(c => c.type === "copie");
const dejaCopiee = n => copiesDe(n).length > 0;
const dejaExportee = n => (n.copies || []).some(c => c.type === "export");
async function enregistrerTransmission(notes, type, details) {
  if (!notes.length) return null;
  const ev = await histoAjouter(Object.assign({ type, uids: notes.map(n => n.uid), titres: notes.slice(0, 60).map(titreNote), nb: notes.length }, details || {}));
  for (const n of notes) await noteModifier(n, { copies: (n.copies || []).concat([{ at: ev.at, ev: ev.id, type }]) });
  return ev;
}

// Une ligne qui résume les pièces jointes (pour les puces et quand la note n'a pas de texte)
function resumePiece(p) {
  if (p.type === "capture") { const z = (p.zones || []).length; return "Capture" + (z ? " · " + z + " zone" + (z > 1 ? "s" : "") : ""); }
  if (p.type === "element") return "Élément : " + tronquer(p.texte ? p.balise + " « " + p.texte + " »" : p.selecteur, 50);
  if (p.type === "texte") return "Texte : « " + tronquer(p.texte, 30) + " »" + (p.remplacement ? " → « " + tronquer(p.remplacement, 30) + " »" : "");
  if (p.type === "mesure") return "Mesure : " + tronquer(p.resume, 60);
  return p.type;
}
const resumePieces = ps => ps.map(resumePiece).join(" ; ");
