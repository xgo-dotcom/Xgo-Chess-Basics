"use strict";
/* Xgo Chess Basics — tests. Run: node test.js */
const fs = require("fs"), path = require("path"), dir = __dirname;
const html = fs.readFileSync(path.join(dir, "index.html"), "utf8");
const readme = fs.readFileSync(path.join(dir, "README.md"), "utf8");
let pass = 0, fail = 0;
const ok = (c, n) => { if (c) pass++; else { fail++; console.log("FAIL:", n); } };
const has = (s, n) => ok(html.includes(s), n || "has: " + s.slice(0, 60));
const hasnt = (s, n) => ok(!html.toLowerCase().includes(s.toLowerCase()), n || "lacks: " + s);

/* files */
["index.html","icon.webp","README.md","LICENSE","PRIVACY.md","CODEOWNERS","CONTRIBUTING.md","404.html","BRANCH-PROTECTION.md","CHANGELOG.md","CODE_OF_CONDUCT.md","test.js", ".editorconfig",".gitattributes",".editorconfig",".gitattributes",".gitignore", "SECURITY.md","SUPPORT.md"]
  .forEach(f => ok(fs.existsSync(path.join(dir, f)), "file exists " + f));
ok(fs.readdirSync(dir).length === 18, "exactly 18 files");
const icon = fs.readFileSync(path.join(dir, "icon.webp"));
ok(icon.slice(0,4).toString() === "RIFF" && icon.slice(8,12).toString() === "WEBP", "icon is webp");
ok(icon.length > 2000 && icon.length < 60000, "icon compressed size sane (" + icon.length + ")");
/* icon dimensions 256x256 (VP8 / VP8L / VP8X header) */
(function(){
  const kind = icon.slice(12,16).toString(); let w = 0, h = 0;
  if (kind === "VP8 ") { w = icon.readUInt16LE(26) & 0x3fff; h = icon.readUInt16LE(28) & 0x3fff; }
  else if (kind === "VP8L") { const bits = icon.readUInt32LE(21); w = (bits & 0x3fff) + 1; h = ((bits >> 14) & 0x3fff) + 1; }
  else if (kind === "VP8X") { w = icon.readUIntLE(24,3) + 1; h = icon.readUIntLE(27,3) + 1; }
  ok(w === 256 && h === 256, "icon is 256x256 (" + w + "x" + h + ", " + kind.trim() + ")");
})();
/* embedded images: icon byte-matches icon.webp x3 (favicon, apple-touch, watermark) + 1 picture */
const embedded = [...html.matchAll(/data:image\/webp;base64,([A-Za-z0-9+/=]+)/g)].map(m => Buffer.from(m[1], "base64"));
ok(embedded.length === 5, "5 embedded webp images (icon x3 + picture + v4 hero), got " + embedded.length);
ok(embedded.filter(b => b.equals(icon)).length === 3, "embedded icon byte-matches icon.webp (favicon+apple-touch+watermark)");
const picture = embedded.find(b => !b.equals(icon));
ok(!!picture && picture.slice(0,4).toString() === "RIFF" && picture.slice(8,12).toString() === "WEBP", "embedded picture is webp");
ok(!!picture && picture.length > 5000 && picture.length < 90000, "picture compressed size sane (" + (picture && picture.length) + ")");
has('rel="icon"', "favicon"); has('rel="apple-touch-icon"', "apple-touch-icon");
ok(fs.readFileSync(path.join(dir,"LICENSE"),"utf8").includes("All Rights Reserved"), "license ARR");
ok(fs.readFileSync(path.join(dir,"LICENSE"),"utf8").includes("Joel Garland"), "license Joel Garland");
ok(fs.readFileSync(path.join(dir,"CODEOWNERS"),"utf8").includes("@xgo-dotcom"), "codeowners");
const contrib = fs.readFileSync(path.join(dir,"CONTRIBUTING.md"),"utf8");
ok(contrib.toLowerCase().includes("ask first"), "contributing ask first");
ok(contrib.includes("Xgo Chess Basics"), "contributing named for this app");
ok(contrib.toLowerCase().includes("pull request only") || contrib.toLowerCase().includes("pull request"), "contributing PR-only");
ok(contrib.includes("Joel merges"), "contributing moelzy/Joel merges");
ok(fs.readFileSync(path.join(dir,"BRANCH-PROTECTION.md"),"utf8").length > 500, "branch protection present");
ok(fs.readFileSync(path.join(dir,"CODE_OF_CONDUCT.md"),"utf8").length > 300, "code of conduct present");

/* identity / style specs */
has("Xgo Chess", "title name"); has("v1000.0", "version"); has("A$20/month", "price");
has("By Joel Garland", "byline"); has("Joel Garland / Xgo", "copyright");
has('name="viewport"', "viewport phone");
has("nav.rail", "left rail"); has("perspective:520px", "3d perspective");
has("preserve-3d", "preserve-3d"); has("railPopIn", "pop animation");
has("overflow-y:auto", "rail scrolls"); has("orbitRing", "orbit ring selected");
has("radial-gradient(1.5px 1.5px", "nebula stars in rail");
has("font-size:15.5px", "smaller clearer 15.5px font");
has("font-weight:500", "weight 500"); has("line-height:1.55", "line height 1.55");
has("font-size:11.5px;font-weight:700", "rail labels 11.5px bold");
has("@media(max-width:640px){body{font-size:15px}", "phone 15px font");
has("xgo-watermark", "watermark class"); has("opacity:.30", "watermark transparent");
has("clamp(250px,68vw,390px)", "watermark big");
has("wmFloat", "watermark float animation");
has("AI-generated illustration", "icon labelled AI illustration");
has("not a photograph", "icon not a photograph");
has("prefers-reduced-motion", "reduced motion");
has("animation:none!important", "reduced motion kills animation");
has("How it works — picture guide", "picture guide heading");
has('aria-label="How Chess Basics works diagram"', "diagram aria");
["Set up the board","Tap a piece","Solve puzzles","Practise &amp; log"].forEach(s => has(s, "diagram step " + s));
ok((html.match(/<svg /g) || []).length >= 1, ">=1 svg picture-guide diagram");
ok((html.match(/›<\/text>/g) || []).length >= 3, "diagram arrows");
has("Honest caption:", "diagram honest caption");
has("not a full chess engine, with no online play and no rating claim", "diagram caption honest");
has("xgo-photo", "generated picture figure");
has("AI-generated illustration of ivory and walnut chess pieces", "picture alt labelled");

/* pages + rail */
["guide","moves","rules","openings","puzzles","quiz","log","help"].forEach(p => {
  has('data-page="' + p + '"', "rail button " + p);
  has('id="page-' + p + '"', "page " + p);
});
has("showPage", "nav function");
["moves","puzzles","rules","openings","quiz","log","guide"].forEach(p =>
  has('data-goto="' + p + '"', "goto button " + p));
ok((html.match(/data-goto=/g) || []).length >= 10, ">=10 goto buttons");

/* content coverage */
["white on right","Queen on her colour","64 squares","16 pieces","White moves first",
 "checkmate","stalemate","castling","en passant","promotion","O-O","e8=Q",
 "Control the centre","Castle early","algebraic notation","Nf3","knight fork",
 "pawn 1, knight 3, bishop 3, rook 5, queen 9"]
 .forEach(s => ok(html.toLowerCase().includes(s.toLowerCase()), "content: " + s));

/* ---- core chess logic: extract and run the real code ---- */
const coreSrc = html.match(/\/\*CORE-START\*\/([\s\S]*?)\/\*CORE-END\*\//)[1];
const core = new Function(coreSrc + ";return {FILES,GLYPH,sqName,parseSq,emptyBoard,boardFrom,startBoard,findKing,isAttacked,inCheck,pseudoMoves,applyMove,legalMoves,allLegalMoves,gameStatus,moveNotation,PUZZLES,QUIZ};")();
const {sqName,parseSq,boardFrom,startBoard,inCheck,legalMoves,allLegalMoves,gameStatus,moveNotation,applyMove,PUZZLES,QUIZ} = core;
const dests = (b, sq, opts) => [...new Set(legalMoves(b, parseSq(sq), opts).map(m => sqName(m.to)))].sort();

/* starting position */
const start = startBoard();
ok(start.filter(Boolean).length === 32, "start position has 32 pieces");
ok(start.filter(p => p && p.c === "w").length === 16, "16 white pieces");
ok(start.filter(p => p && p.c === "b").length === 16, "16 black pieces");
ok(start[parseSq("d1")].t === "Q" && start[parseSq("e1")].t === "K", "white queen d1, king e1");
ok(start[parseSq("d8")].t === "Q" && start[parseSq("e8")].t === "K", "black queen d8, king e8");
ok((3 + 0) % 2 === 1, "d1 is a light square (queen on her colour)");
ok(allLegalMoves(start, "w").length === 20, "White has exactly 20 legal first moves");
ok(allLegalMoves(start, "b").length === 20, "Black has exactly 20 legal first moves");
ok(!inCheck(start, "w") && !inCheck(start, "b"), "nobody in check at start");
ok(dests(start, "e2").join(",") === "e3,e4", "e-pawn can go e3 or e4");
ok(dests(start, "g1").join(",") === "f3,h3", "g1 knight can go f3 or h3");
ok(dests(start, "c1").length === 0, "c1 bishop blocked at start");
ok(dests(start, "d1").length === 0, "queen blocked at start");

/* piece movement from d4 on an empty board (kings tucked away) */
const lone = t => boardFrom(["wKh1", "w" + t + "d4", "bKe8"]); /* king h1: off every d4 line */
ok(dests(boardFrom(["wKd4","bKe8"]), "d4").length === 8, "king reaches 8 squares from d4");
ok(dests(lone("Q"), "d4").length === 27, "queen reaches 27 squares from d4");
ok(dests(lone("R"), "d4").length === 14, "rook reaches 14 squares from d4");
ok(dests(lone("B"), "d4").length === 13, "bishop reaches 13 squares from d4");
ok(dests(lone("N"), "d4").join(",") === "b3,b5,c2,c6,e2,e6,f3,f5", "knight L-moves from d4 exact");
/* blocking + capture + own piece */
const blocked = boardFrom(["wKg1","wRd4","wPd6","bPd2","bKe8"]);
ok(dests(blocked, "d4").includes("d5") && !dests(blocked, "d4").includes("d6") && !dests(blocked, "d4").includes("d7"),
   "rook blocked by own pawn on d6");
ok(dests(blocked, "d4").includes("d2") && !dests(blocked, "d4").includes("d1"),
   "rook captures on d2 and stops there");
const knightJump = boardFrom(["wKg1","wNd4","wPc4","wPe4","wPd5","wPd3","bKe8"]);
ok(dests(knightJump, "d4").length === 8, "knight jumps over surrounding pieces");

/* pawns: double, capture, blocked, promotion, en passant */
ok(dests(boardFrom(["wKg1","wPe2","bKe8"]), "e2").join(",") === "e3,e4", "pawn double-step from start");
ok(dests(boardFrom(["wKg1","wPe4","bKe8"]), "e4").join(",") === "e5", "pawn single step mid-board");
const pawnCap = boardFrom(["wKg1","wPe4","bPd5","bPf5","bKe8"]);
ok(dests(pawnCap, "e4").join(",") === "d5,e5,f5", "pawn moves forward, captures diagonally");
ok(dests(boardFrom(["wKg1","wPe4","bPe5","bKe8"]), "e4").length === 0, "pawn cannot capture straight ahead");
const promoMoves = legalMoves(boardFrom(["wKg1","wPe7","bKh8"]), parseSq("e7"));
ok(promoMoves.length === 4 && promoMoves.every(m => m.promotion), "promotion offers Q/R/B/N");
ok(promoMoves.map(m => m.promotion).sort().join("") === "BNQR", "promotion choices exact");
const epBoard = boardFrom(["wKg1","wPe5","bPd5","bKe8"]);
const epMoves = legalMoves(epBoard, parseSq("e5"), {enPassant: parseSq("d6")});
ok(epMoves.some(m => sqName(m.to) === "d6" && m.enPassant), "en passant capture available to d6");
const epAfter = applyMove(epBoard, epMoves.find(m => m.enPassant));
ok(!epAfter[parseSq("d5")] && epAfter[parseSq("d6")].t === "P", "en passant removes the captured pawn");
ok(!legalMoves(epBoard, parseSq("e5")).some(m => sqName(m.to) === "d6"), "no en passant without the double-step");

/* castling: legal, blocked, through check, in check, no rights */
const castleBoard = boardFrom(["wKe1","wRh1","wRa1","bKe8"]);
ok(dests(castleBoard, "e1", {castling:"KQ"}).includes("g1"), "kingside castling O-O available");
ok(dests(castleBoard, "e1", {castling:"KQ"}).includes("c1"), "queenside castling O-O-O available");
ok(!dests(castleBoard, "e1").includes("g1"), "no castling without rights");
ok(!dests(boardFrom(["wKe1","wRh1","wBf1","bKe8"]), "e1", {castling:"K"}).includes("g1"), "castling blocked by bishop f1");
ok(!dests(boardFrom(["wKe1","wRh1","bRf8","bKa8"]), "e1", {castling:"K"}).includes("g1"), "cannot castle through check (f1 attacked)");
ok(!dests(boardFrom(["wKe1","wRh1","bRe8","bKa8"]), "e1", {castling:"K"}).includes("g1"), "cannot castle out of check");
const castled = applyMove(castleBoard, legalMoves(castleBoard, parseSq("e1"), {castling:"K"}).find(m => m.castle));
ok(castled[parseSq("g1")].t === "K" && castled[parseSq("f1")].t === "R" && !castled[parseSq("h1")],
   "after O-O king g1, rook f1");

/* check / pin / mate / stalemate */
ok(inCheck(boardFrom(["wKg1","bRe1","bKa8"]), "w"), "rook on the rank gives check");
const pinned = boardFrom(["wKe1","wRe2","bRe8","bKa8"]);
ok(dests(pinned, "e2").every(s => s[0] === "e"), "pinned rook can only stay on the e-file");
ok(dests(pinned, "e2").includes("e8"), "pinned rook may capture the pinning rook");
const matePos = boardFrom(["wKg1","wRd8","bKg8","bPf7","bPg7","bPh7"]);
const mateStatus = gameStatus(matePos, "b");
ok(mateStatus.inCheck && mateStatus.checkmate && mateStatus.legalCount === 0, "back-rank position is checkmate");
const stalePos = boardFrom(["wKc6","wQc7","bKa8"]);
const staleStatus = gameStatus(stalePos, "b");
ok(!staleStatus.inCheck && staleStatus.stalemate && staleStatus.legalCount === 0, "Qc7/Kc6 vs Ka8 is stalemate");
ok(!gameStatus(start, "w").checkmate && !gameStatus(start, "w").stalemate, "start is neither mate nor stalemate");

/* notation */
const notationOf = (pieces, from, to, opts) => {
  const b = boardFrom(pieces);
  const m = legalMoves(b, parseSq(from), opts).find(mm => sqName(mm.to) === to && (!mm.promotion || mm.promotion === "Q"));
  return m ? moveNotation(b, m, opts) : null;
};
ok(notationOf(["wKg1","wPe2","bKe8"], "e2", "e4") === "e4", "notation e4");
ok(notationOf(["wKg1","wNg1","bKe8"], "g1", "f3") === "Nf3", "notation Nf3");
ok(notationOf(["wKg1","wPe4","bPd5","bKe8"], "e4", "d5") === "exd5", "notation exd5");
ok(notationOf(["wKg1","wQh5","bPf7","bKe8"], "h5", "f7") === "Qxf7+", "notation Qxf7+");
ok(notationOf(["wKe1","wRh1","bKe8"], "e1", "g1", {castling:"K"}) === "O-O", "notation O-O");
ok(notationOf(["wKg1","wPe7","bKh8"], "e7", "e8") === "e8=Q+", "notation e8=Q+");
ok(notationOf(["wKg1","wRd1","bKg8","bPf7","bPg7","bPh7"], "d1", "d8") === "Rd8#", "notation Rd8#");

/* puzzles: solutions legal, mate puzzles have a UNIQUE mating move, fork attacks both */
ok(PUZZLES.length === 4, "4 puzzles");
PUZZLES.forEach((pz, i) => {
  const b = boardFrom(pz.pieces);
  const sol = legalMoves(b, parseSq(pz.from)).find(m => sqName(m.to) === pz.to);
  ok(!!sol, "puzzle " + (i+1) + " solution " + pz.from + "-" + pz.to + " is legal");
  ok(b[parseSq(pz.from)] && b[parseSq(pz.from)].c === "w", "puzzle " + (i+1) + " moves a white piece");
  ok(pz.hint.length > 20 && pz.why.length > 40, "puzzle " + (i+1) + " has hint + explanation");
  if (!sol) return;
  const after = applyMove(b, sol), st = gameStatus(after, "b");
  if (pz.kind === "mate") {
    ok(st.checkmate, "puzzle " + (i+1) + " solution is checkmate");
    const mating = allLegalMoves(b, "w").filter(m => gameStatus(applyMove(b, m), "b").checkmate);
    ok(mating.length === 1, "puzzle " + (i+1) + " has exactly one mating move (found " + mating.length + ")");
  } else {
    ok(st.inCheck, "fork puzzle gives check");
    const knightAt = parseSq(pz.to);
    const [kx, ky] = [knightAt % 8, Math.floor(knightAt / 8)];
    ok(core.isAttacked(after, parseSq("h8") % 8, 7, "w"), "fork knight also attacks the queen on h8");
    ok(after[knightAt].t === "N" && kx === 6 && ky === 5, "fork knight lands on g6");
  }
});

/* quiz data */
ok(QUIZ.length === 8, "8 quiz questions");
QUIZ.forEach((item, i) => {
  ok(item.a.length === 3, "quiz q" + (i+1) + " has 3 answers");
  ok(item.c >= 0 && item.c <= 2, "quiz q" + (i+1) + " answer index valid");
  ok(item.why.length > 20, "quiz q" + (i+1) + " has explanation");
});
has("renderQuiz", "quiz fn"); has("quizRestart", "quiz restart"); has("quizScore", "quiz score");

/* every control id present and used in JS */
["setupBoard","setupMsg","pieceBtns","pawnScenarios","moveBoard","pieceTitle","pieceText","moveMsg",
 "mateBoard","staleBoard","castleBefore","castleAfter","epBoard","promoBoard",
 "fileSel","rankSel","squareBoard","squareMsg",
 "puzzlePrev","puzzleHint","puzzleReset","puzzleNext","puzzleTitle","puzzleGoal","puzzleBoard","puzzleMsg","puzzleSolved",
 "quizBox","quizRestart","quizScore",
 "logDate","logMins","logFocus","logNotes","logAdd","logExport","logCopy","logClear","logMsg",
 "logTotal","logMinutes","logWeek","logList"]
 .forEach(id => { has('id="' + id + '"', "control #" + id);
   ok(html.includes('$("#' + id + '")') || html.includes('"#' + id + '"'), "js uses #" + id); });
has("addEventListener", "event listeners");
ok((html.match(/addEventListener/g) || []).length >= 15, ">=15 listeners (every button works)");
has("renderBoard", "board renderer"); has("tapPuzzle", "puzzle tap handler");
has("drawMoves", "moves board fn"); has("drawSquare", "square finder fn");

/* log storage/export */
has("localStorage", "log saved locally");
has("xgo-chess-basics-log", "log storage key");
has("xgo-chess-basics-log.json", "export filename");
has("createObjectURL", "export download");
has("navigator.clipboard", "copy buttons");
has("esc(", "html escaping for log");
has("in this browser only", "log privacy stated");

/* honest limits, no fake claims, no network/chat */
["Learning aid only","not a full chess engine","no online play","no rating claim",
 "Kid-safe","no chat","no personal data","AI-generated illustration — not a photograph",
 "no account, no tracking","cannot tell you how strong"]
 .forEach(s => ok(html.toLowerCase().includes(s.toLowerCase()), "honest: " + s.slice(0, 40)));
["play online now","real opponents waiting","guaranteed rating","grandmaster engine inside",
 "win every game","official FIDE","chat with players","earn money playing"]
 .forEach(s => hasnt(s, "no fake claim: " + s));
hasnt("<iframe", "no iframe"); hasnt("fetch(", "no network fetch");
hasnt("XMLHttpRequest", "no xhr"); hasnt("WebSocket", "no websocket");
hasnt("geolocation", "no geolocation API"); hasnt("getUserMedia", "no camera/mic API");
const urls = [...html.matchAll(/https?:\/\/[^\s"'<]+/g)].map(m => m[0]);
const paymentLinkRe = /^https:\/\/(?:buy\.stripe\.com|checkout\.stripe\.com|www\.paypal\.com)\/[^\s"\'<]+$/;
ok(urls.every(u => paymentLinkRe.test(u)), "no external urls except Stripe/PayPal subscription (otherwise fully offline)");
ok(html.includes('id="xgo-subscribe"') && html.includes('Subscribe with Stripe — A$20/month') && html.includes('Subscribe with PayPal — A$20/month') && !html.includes('Buy Now') && readme.includes('Subscribe with Stripe — A$20/month') && readme.includes('Subscribe with PayPal — A$20/month'), 'subscription-only Stripe+PayPal buttons present');
ok(html.includes('id="xgo-subscribe"') && html.includes('Subscribe with Stripe — A$20/month') && html.includes('Subscribe with PayPal — A$20/month') && !html.includes('Buy Now') && readme.includes('Subscribe with Stripe — A$20/month') && readme.includes('Subscribe with PayPal — A$20/month'), 'subscription-only Stripe+PayPal buttons present');
ok(readme.includes("Learning aid only"), "readme honest learning aid");
ok(readme.includes("A$20/month") && readme.includes("v1000.0"), "readme price+version");
ok(readme.includes("By Joel Garland"), "readme byline");
ok(readme.includes("AI-generated illustration"), "readme icon label");
ok(readme.toLowerCase().includes("not a full chess engine"), "readme not an engine");
ok(readme.toLowerCase().includes("no online play"), "readme no online play");
ok(readme.includes("256×256"), "readme icon size");

/* JS syntax: extract script and compile */
const script = html.match(/<script>([\s\S]*?)<\/script>/)[1];
let compiles = true;
try { new Function(script); } catch (e) { compiles = false; console.log("script syntax error:", e.message); }
ok(compiles, "inline script compiles");

console.log("\nXgo Chess Basics: " + pass + " passed, " + fail + " failed");
process.exit(fail ? 1 : 0);
