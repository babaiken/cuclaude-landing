'use strict';

var I18N = {
      en: {
        badge: "AI TRANSFORMATION, RUN BY ENGINEERS",
        heroA: "Software, rebuilt on an ", heroHl: "AI-first", heroB: " foundation.",
        heroP: "We're ten senior engineers who find where your software delivery loses time and money, then rebuild those parts around AI. An engagement starts with a two-week audit and ends with automation running in production.",
        cta: "Book a two-week audit", heroStats: "The people who reply are the ones who'll do the work.",
        servicesKicker: "/ SERVICES", servicesTitle: "What we do",
        methodKicker: "/ METHOD", methodTitle: "How we build", methodIntro: "Six practices we use on every engagement, and what each one means for you in practice.",
        gapKicker: "/ THE GAP", gapTitle: "What waiting costs you",
        gapIntro: "The shape is the same in every audit we run: the cost of the current process keeps climbing, while an automated one levels off after a short ramp-up. How wide the gap gets differs from company to company, and that is exactly what the audit measures.",
        gapLine1: "CURRENT PROCESS", gapLine2: "AFTER AUTOMATION", gapLine3: "THE GAP IS YOUR UPSIDE",
        gapX0: "MONTH 0", gapY: "RELATIVE OPERATING COST",
        gapNote: "THE CURVE IS ILLUSTRATIVE. THE AUDIT PUTS YOUR OWN NUMBERS ON THESE AXES.",
        processKicker: "/ PROCESS", processTitle: "How transformation runs",
        edgeKicker: "/ THE EDGE", edgeTitle: "AI-native from day one. Idea to production, one team.",
        edgeIntro: "Cuclau.de was started by five engineers who spent years shipping software the traditional way and decided the AI-first way deserved a company built around it from scratch. The same ten people take a raw idea through architecture, build and production, and have done so across fintech, logistics, retail, healthcare and manufacturing.",
        teamKicker: "/ TEAM", teamTitle: "Who you'll work with",
        teamIntro: "Cuclau.de is ten people, with no account managers in between. These five founded it; you'll know the rest by name within the first week.",
        statsNote: "MEASURED ON OUR OWN ENGAGEMENTS SO FAR. THE AUDIT ESTIMATES WHAT THE SAME APPROACH DOES FOR YOUR STACK.",
        coverageKicker: "/ COVERAGE", coverageTitle: "Everything covered. One team.",
        coverageIntro: "Every discipline a project needs sits inside the same ten people: project management, product, development, data, infrastructure and QA. Nothing is subcontracted, and nothing falls into the gap between vendors.",
        contactKicker: "/ CONTACT", contactTitle: "Tell us what's slowing you down.",
        contactIntro: "One message is enough. You'll get a reply from one of the founders within a business day, usually with a proposed audit scope rather than a sales pitch.",
        orEmail: "OR EMAIL US DIRECTLY",
        sentMsg: "YOUR EMAIL APP SHOULD NOW BE OPEN WITH THE MESSAGE READY — JUST HIT SEND. IF IT ISN'T, WRITE TO CONTACT@CUCLAU.DE.",
        nameL: "NAME", emailL: "WORK EMAIL", msgL: "WHAT DO YOU NEED?",
        namePh: "Your name", emailPh: "you@company.com", msgPh: "In a sentence or two: what should move faster?", send: "Send",
        copyright: "© 2026 CUCLAU.DE · AI-FIRST DEVELOPMENT & TRANSFORMATION",
        services: [
          { num: "01 / AUDIT", title: "AI Audit", desc: "Two weeks inside your repos, pipelines and ticket history. You get a ranked list of automation targets, each with an estimated saving and a rough cost to build." },
          { num: "02 / AUTOMATE", title: "Workflow Automation", desc: "We build what the audit found: automated delivery pipelines, code review, testing, and the business processes around them. Agents where they earn their keep, ordinary scripts everywhere else." },
          { num: "03 / INFRA", title: "Infrastructure Readiness", desc: "Model access, data plumbing, monitoring and cost control, so the AI systems we build keep working after we hand them over." }
        ],
        methods: [
          { tag: "SDD", title: "Spec-Driven Development", desc: "We write the spec first, then hold generated code to it. When requirements change we regenerate against the new spec instead of patching, so the codebase never drifts from what was agreed." },
          { tag: "AGENTIC FLOW", title: "Agentic Workflows", desc: "Pipelines of AI agents that plan, execute and check work in sequence. Your people review the results and make the calls instead of retyping data between tools." },
          { tag: "RAG", title: "Retrieval-Augmented Systems", desc: "We wire models into your documents, tickets and databases, so answers come from your company's knowledge instead of a model's guesswork." },
          { tag: "MCP", title: "Tool & System Integration", desc: "One standard protocol between models and your CRM, ERP and CI/CD. Swap a tool or a model later and the integration survives." },
          { tag: "EVALS", title: "Evals & Guardrails", desc: "Before an AI behavior ships, it has to pass a test suite with criteria we agree on together. Anything that can't be measured doesn't go to production." },
          { tag: "CONTEXT ENG", title: "Context Engineering", desc: "Prompts, memory and data flow designed as one system. In our experience this is most of the difference between a flashy demo and something still working in month six." }
        ],
        steps: [
          { num: "01", title: "Audit", desc: "Two weeks inside your workflows, repos and tickets. You get a ranked map of automation targets with the expected saving on each." },
          { num: "02", title: "Blueprint", desc: "Target architecture and a rollout order: what changes first, what it depends on, and what each step costs." },
          { num: "03", title: "Automate", desc: "We build and ship the pipelines, agents and integrations from the blueprint, then run them next to your team until they hold up under real load." },
          { num: "04", title: "Scale", desc: "Handover, training and monitoring, with one goal: you stop needing us." }
        ],
        edge: [
          { tag: "DAY 1", title: "AI-first since founding", desc: "Every process, tool and hire here was chosen with AI already in the loop. There was never an old way of working to unlearn." },
          { tag: "IDEA → PROD", title: "Full path, one team", desc: "You explain the business problem once. The people who hear it are the same ones who design, build and deploy the answer." },
          { tag: "INDUSTRIES", title: "Cross-industry depth", desc: "Between us we've shipped systems in fintech, logistics, retail, healthcare and manufacturing. Patterns from one industry keep paying off in the next." },
          { tag: "TECH EDGE", title: "Always on the frontier", desc: "New models, protocols and tooling get tried here within weeks of release. Whatever survives our own daily use is what we bring to client work." }
        ],
        stats: [
          { value: "−70%", label: "DELIVERY TIME, RECENT PROJECTS" },
          { value: "−65%", label: "DEVELOPMENT COST, RECENT PROJECTS" },
          { value: "10", label: "SENIOR ENGINEERS, NO MIDDLE LAYERS" }
        ],
        team: [
          { num: "01", title: "Mikita Anisimau", desc: "CEO. Scopes every engagement personally and stays your point of contact through delivery.", alt: "Mikita Anisimau, co-founder and CEO of Cuclau.de" },
          { num: "02", title: "Leanid Kopats", desc: "CTO. Owns the architecture and the engineering side of every audit.", alt: "Leanid Kopats, co-founder and CTO of Cuclau.de" },
          { num: "03", title: "Artur Klimovich", desc: "Chief AI Officer. Decides which models, agents and protocols make it into client work.", alt: "Artur Klimovich, co-founder and Chief AI Officer of Cuclau.de" },
          { num: "04", title: "Andrei Bahdanovich", desc: "Chief Product Officer. Turns business problems into specs that engineers can be held to." },
          { num: "05", title: "Yauheni Bakhar", desc: "Chief Data Officer. Owns the data pipelines, RAG systems and evals behind everything we ship.", alt: "Yauheni Bakhar, co-founder and Chief Data Officer of Cuclau.de" },
          { num: "+5", title: "…and five more engineers", desc: "Senior developers across backend, frontend, data and infrastructure. No juniors learning on your budget." }
        ],
        coverage: [
          { num: "A", title: "Project Management", desc: "Scope, cadence and delivery, run by people who ship AI systems every week." },
          { num: "B", title: "Product & Design", desc: "Strategy, UX and interface work that turns a business idea into a product worth validating." },
          { num: "C", title: "Development", desc: "Spec-driven, agent-assisted engineering that holds up in production." },
          { num: "D", title: "Data & ML", desc: "Pipelines, models, RAG and evals. The intelligence layer, built and then actually measured." },
          { num: "E", title: "Infrastructure", desc: "Cloud, CI/CD and monitoring, from the first deploy through day-to-day operations." },
          { num: "F", title: "QA", desc: "Automated test suites, AI-behavior evals and release gates on everything we ship." }
        ]
      },
      de: {
        badge: "KI-TRANSFORMATION, GEFÜHRT VON INGENIEUREN",
        heroA: "Software, neu gebaut auf einem ", heroHl: "AI-first", heroB: " Fundament.",
        heroP: "Wir sind zehn Senior-Ingenieure. Wir finden, wo Ihre Softwareentwicklung Zeit und Geld verliert, und bauen diese Stellen um KI herum neu. Ein Engagement beginnt mit einem zweiwöchigen Audit und endet mit Automatisierung, die in Produktion läuft.",
        cta: "Zweiwöchiges Audit anfragen", heroStats: "Es antworten die Leute, die nachher auch die Arbeit machen.",
        servicesKicker: "/ LEISTUNGEN", servicesTitle: "Was wir tun",
        methodKicker: "/ METHODE", methodTitle: "Wie wir bauen", methodIntro: "Sechs Praktiken, mit denen wir in jedem Engagement arbeiten, und was jede davon konkret für Sie bedeutet.",
        gapKicker: "/ DIE LÜCKE", gapTitle: "Was Sie das Warten kostet",
        gapIntro: "Die Form ist in jedem Audit dieselbe: Die Kosten des aktuellen Prozesses steigen weiter, ein automatisierter flacht nach kurzem Anlauf ab. Wie breit die Lücke wird, unterscheidet sich von Firma zu Firma. Genau das misst das Audit.",
        gapLine1: "AKTUELLER PROZESS", gapLine2: "NACH DER AUTOMATISIERUNG", gapLine3: "DIE LÜCKE IST IHR POTENZIAL",
        gapX0: "MONAT 0", gapY: "RELATIVE BETRIEBSKOSTEN",
        gapNote: "DIE KURVE IST ILLUSTRATIV. DAS AUDIT SETZT IHRE EIGENEN ZAHLEN AUF DIESE ACHSEN.",
        processKicker: "/ PROZESS", processTitle: "So läuft die Transformation",
        edgeKicker: "/ DER VORSPRUNG", edgeTitle: "KI-nativ seit Tag eins. Von der Idee bis zur Produktion, ein Team.",
        edgeIntro: "Cuclau.de wurde von fünf Ingenieuren gegründet, die jahrelang Software auf die klassische Art ausgeliefert haben und fanden, dass die AI-first-Arbeitsweise eine von Grund auf darum gebaute Firma verdient. Dieselben zehn Leute führen eine rohe Idee durch Architektur, Build und Produktion, und das in Fintech, Logistik, Handel, Gesundheit und Fertigung.",
        teamKicker: "/ TEAM", teamTitle: "Mit wem Sie arbeiten",
        teamIntro: "Cuclau.de sind zehn Leute, ohne Account-Manager dazwischen. Diese fünf haben die Firma gegründet; den Rest kennen Sie nach der ersten Woche beim Namen.",
        statsNote: "GEMESSEN AN UNSEREN BISHERIGEN PROJEKTEN. DAS AUDIT SCHÄTZT, WAS DERSELBE ANSATZ AUF IHREM STACK BEWIRKT.",
        coverageKicker: "/ ABDECKUNG", coverageTitle: "Alles abgedeckt. Ein Team.",
        coverageIntro: "Jede Disziplin, die ein Projekt braucht, sitzt in denselben zehn Leuten: Projektmanagement, Produkt, Entwicklung, Daten, Infrastruktur und QA. Nichts wird untervergeben, nichts fällt zwischen Dienstleister.",
        contactKicker: "/ KONTAKT", contactTitle: "Sagen Sie uns, was Sie bremst.",
        contactIntro: "Eine Nachricht genügt. Sie bekommen innerhalb eines Werktags eine Antwort von einem der Gründer, meist mit einem vorgeschlagenen Audit-Scope statt eines Sales-Pitchs.",
        orEmail: "ODER SCHREIBEN SIE UNS DIREKT",
        sentMsg: "IHR E-MAIL-PROGRAMM SOLLTE SICH JETZT MIT DER FERTIGEN NACHRICHT GEÖFFNET HABEN — NUR NOCH ABSENDEN. FALLS NICHT: CONTACT@CUCLAU.DE.",
        nameL: "NAME", emailL: "GESCHÄFTLICHE E-MAIL", msgL: "WAS BRAUCHEN SIE?",
        namePh: "Ihr Name", emailPh: "sie@firma.de", msgPh: "In ein, zwei Sätzen: Was soll schneller gehen?", send: "Senden",
        copyright: "© 2026 CUCLAU.DE · AI-FIRST ENTWICKLUNG & TRANSFORMATION",
        services: [
          { num: "01 / AUDIT", title: "AI-Audit", desc: "Zwei Wochen in Ihren Repos, Pipelines und Tickets. Sie bekommen eine priorisierte Liste von Automatisierungszielen, jeweils mit geschätzter Ersparnis und grobem Umsetzungsaufwand." },
          { num: "02 / AUTOMATISIEREN", title: "Workflow-Automatisierung", desc: "Wir bauen, was das Audit gefunden hat: automatisierte Delivery-Pipelines, Code-Review, Tests und die Geschäftsprozesse drumherum. Agenten, wo sie sich bezahlt machen, gewöhnliche Skripte überall sonst." },
          { num: "03 / INFRA", title: "Infrastruktur-Readiness", desc: "Modellzugang, Datenanbindung, Monitoring und Kostenkontrolle, damit die KI-Systeme nach der Übergabe weiterlaufen." }
        ],
        methods: [
          { tag: "SDD", title: "Spec-Driven Development", desc: "Wir schreiben zuerst die Spezifikation und messen generierten Code daran. Ändern sich Anforderungen, regenerieren wir gegen die neue Spec statt zu flicken. So driftet die Codebasis nie vom Vereinbarten weg." },
          { tag: "AGENTIC FLOW", title: "Agentische Workflows", desc: "Pipelines aus KI-Agenten, die Arbeit planen, ausführen und prüfen. Ihre Leute bewerten Ergebnisse und treffen Entscheidungen, statt Daten zwischen Tools abzutippen." },
          { tag: "RAG", title: "Retrieval-Augmented Systems", desc: "Wir verbinden Modelle mit Ihren Dokumenten, Tickets und Datenbanken. Antworten kommen aus dem Wissen Ihres Unternehmens statt aus dem Raten eines Modells." },
          { tag: "MCP", title: "Tool- & System-Integration", desc: "Ein Standardprotokoll zwischen Modellen und Ihrem CRM, ERP und CI/CD. Wenn Sie später ein Tool oder Modell austauschen, überlebt die Integration." },
          { tag: "EVALS", title: "Evals & Guardrails", desc: "Bevor ein KI-Verhalten live geht, muss es eine Testsuite bestehen, deren Kriterien wir gemeinsam festlegen. Was sich nicht messen lässt, geht nicht in Produktion." },
          { tag: "CONTEXT ENG", title: "Context Engineering", desc: "Prompts, Memory und Datenfluss als ein System entworfen. Nach unserer Erfahrung liegt hier der größte Teil des Unterschieds zwischen einer schicken Demo und etwas, das im sechsten Monat noch läuft." }
        ],
        steps: [
          { num: "01", title: "Audit", desc: "Zwei Wochen in Ihren Workflows, Repos und Tickets. Sie bekommen eine priorisierte Karte der Automatisierungsziele mit der erwarteten Ersparnis je Ziel." },
          { num: "02", title: "Blueprint", desc: "Zielarchitektur und eine Rollout-Reihenfolge: was sich zuerst ändert, wovon es abhängt und was jeder Schritt kostet." },
          { num: "03", title: "Automatisieren", desc: "Wir bauen und liefern die Pipelines, Agenten und Integrationen aus dem Blueprint und betreiben sie neben Ihrem Team, bis sie unter echter Last halten." },
          { num: "04", title: "Skalieren", desc: "Übergabe, Schulung und Monitoring, mit einem Ziel: Sie brauchen uns nicht mehr." }
        ],
        edge: [
          { tag: "TAG 1", title: "AI-first seit Gründung", desc: "Jeder Prozess, jedes Tool und jede Einstellung hier wurde mit KI im Blick gewählt. Es gab nie eine alte Arbeitsweise, die man erst verlernen müsste." },
          { tag: "IDEE → PROD", title: "Der ganze Weg, ein Team", desc: "Sie erklären das Geschäftsproblem ein Mal. Die Leute, die zuhören, sind dieselben, die die Lösung entwerfen, bauen und deployen." },
          { tag: "BRANCHEN", title: "Branchenübergreifende Tiefe", desc: "Zusammengenommen haben wir Systeme in Fintech, Logistik, Handel, Gesundheit und Fertigung ausgeliefert. Muster aus einer Branche zahlen sich in der nächsten wieder aus." },
          { tag: "TECH EDGE", title: "Immer an der Front", desc: "Neue Modelle, Protokolle und Tools werden hier Wochen nach Release ausprobiert. Was den eigenen Alltag übersteht, kommt in Kundenprojekte." }
        ],
        stats: [
          { value: "−70%", label: "LIEFERZEIT, JÜNGSTE PROJEKTE" },
          { value: "−65%", label: "ENTWICKLUNGSKOSTEN, JÜNGSTE PROJEKTE" },
          { value: "10", label: "SENIOR-INGENIEURE, KEINE ZWISCHENEBENEN" }
        ],
        team: [
          { num: "01", title: "Mikita Anisimau", desc: "CEO. Scoped jedes Engagement persönlich und bleibt bis zur Lieferung Ihr Ansprechpartner.", alt: "Mikita Anisimau, Mitgründer und CEO von Cuclau.de" },
          { num: "02", title: "Leanid Kopats", desc: "CTO. Verantwortet die Architektur und die Engineering-Seite jedes Audits.", alt: "Leanid Kopats, Mitgründer und CTO von Cuclau.de" },
          { num: "03", title: "Artur Klimovich", desc: "Chief AI Officer. Entscheidet, welche Modelle, Agenten und Protokolle es in Kundenprojekte schaffen.", alt: "Artur Klimovich, Mitgründer und Chief AI Officer von Cuclau.de" },
          { num: "04", title: "Andrei Bahdanovich", desc: "Chief Product Officer. Übersetzt Geschäftsprobleme in Specs, an denen sich das Engineering messen lassen muss." },
          { num: "05", title: "Yauheni Bakhar", desc: "Chief Data Officer. Verantwortet Datenpipelines, RAG-Systeme und Evals hinter allem, was wir ausliefern.", alt: "Yauheni Bakhar, Mitgründer und Chief Data Officer von Cuclau.de" },
          { num: "+5", title: "…und fünf weitere Ingenieure", desc: "Senior-Entwickler für Backend, Frontend, Daten und Infrastruktur. Keine Junioren, die auf Ihre Rechnung lernen." }
        ],
        coverage: [
          { num: "A", title: "Projektmanagement", desc: "Scope, Takt und Delivery, geführt von Leuten, die jede Woche KI-Systeme ausliefern." },
          { num: "B", title: "Produkt & Design", desc: "Strategie-, UX- und Interface-Arbeit, die aus einer Geschäftsidee ein validierbares Produkt macht." },
          { num: "C", title: "Entwicklung", desc: "Spec-getriebenes, agentengestütztes Engineering, das in Produktion besteht." },
          { num: "D", title: "Data & ML", desc: "Pipelines, Modelle, RAG und Evals. Die Intelligenzschicht, gebaut und danach tatsächlich gemessen." },
          { num: "E", title: "Infrastruktur", desc: "Cloud, CI/CD und Monitoring, vom ersten Deploy bis in den täglichen Betrieb." },
          { num: "F", title: "QA", desc: "Automatisierte Testsuiten, KI-Verhaltens-Evals und Release-Gates für alles, was wir ausliefern." }
        ]
      },
      by: {
        badge: "AI-ТРАНСФАРМАЦЫЯ РУКАМІ ІНЖЫНЕРАЎ",
        heroA: "Софт, перабудаваны на ", heroHl: "AI-first", heroB: " падмурку.",
        heroP: "Мы — дзесяць сеньёр-інжынераў. Мы знаходзім, дзе ваша распрацоўка губляе час і грошы, і перабудоўваем гэтыя месцы вакол AI. Праект пачынаецца з двухтыднёвага аўдыту і заканчваецца аўтаматызацыяй, якая працуе ў прадакшэне.",
        cta: "Замовіць двухтыднёвы аўдыт", heroStats: "Адказваюць тыя ж людзі, якія потым будуць рабіць працу.",
        servicesKicker: "/ ПАСЛУГІ", servicesTitle: "Што мы робім",
        methodKicker: "/ МЕТАД", methodTitle: "Як мы будуем", methodIntro: "Шэсць практык, якія мы выкарыстоўваем у кожным праекце, і што кожная з іх значыць для вас на практыцы.",
        gapKicker: "/ РАЗРЫЎ", gapTitle: "Колькі каштуе чаканне",
        gapIntro: "Форма аднолькавая ў кожным аўдыце: выдаткі цяперашняга працэсу растуць далей, аўтаматызаваны пасля кароткага разгону выраўноўваецца. Наколькі шырокім будзе разрыў, залежыць ад кампаніі — якраз гэта аўдыт і вымярае.",
        gapLine1: "ЦЯПЕРАШНІ ПРАЦЭС", gapLine2: "ПАСЛЯ АЎТАМАТЫЗАЦЫІ", gapLine3: "РАЗРЫЎ — ГЭТА ВАШ ПАТЭНЦЫЯЛ",
        gapX0: "МЕСЯЦ 0", gapY: "АДНОСНЫЯ АПЕРАЦЫЙНЫЯ ВЫДАТКІ",
        gapNote: "КРЫВАЯ ІЛЮСТРАЦЫЙНАЯ. АЎДЫТ ПАСТАВІЦЬ НА ГЭТЫЯ ВОСІ ВАШЫЯ ЎЛАСНЫЯ ЛІЧБЫ.",
        processKicker: "/ ПРАЦЭС", processTitle: "Як праходзіць трансфармацыя",
        edgeKicker: "/ ПЕРАВАГА", edgeTitle: "AI-натыўныя з першага дня. Ад ідэі да прадакшэну — адна каманда.",
        edgeIntro: "Cuclau.de заснавалі пяць інжынераў, якія гадамі пастаўлялі софт традыцыйным спосабам і вырашылі, што AI-first падыход заслугоўвае кампаніі, пабудаванай вакол яго з нуля. Тыя ж дзесяць чалавек праводзяць сырую ідэю праз архітэктуру, распрацоўку і прадакшэн — у фінтэху, лагістыцы, рытэйле, медыцыне і вытворчасці.",
        teamKicker: "/ КАМАНДА", teamTitle: "З кім вы будзеце працаваць",
        teamIntro: "Cuclau.de — гэта дзесяць чалавек, без акаўнт-менеджараў паміж вамі і працай. Гэтыя пяцёра заснавалі кампанію; астатніх вы будзеце ведаць па імёнах ужо праз тыдзень.",
        statsNote: "ВЫМЕРАНА НА НАШЫХ УЛАСНЫХ ПРАЕКТАХ. АЎДЫТ АЦЭНІЦЬ, ШТО ТОЙ ЖА ПАДЫХОД ДАСЦЬ НА ВАШЫМ СТЭКУ.",
        coverageKicker: "/ ПАКРЫЦЦЁ", coverageTitle: "Закрыта ўсё. Адна каманда.",
        coverageIntro: "Кожная патрэбная праекту дысцыпліна жыве ў тых самых дзесяці людзях: праектнае кіраванне, прадукт, распрацоўка, дадзеныя, інфраструктура і QA. Нічога не аддаём субпадрадчыкам, нішто не правальваецца паміж вендарамі.",
        contactKicker: "/ КАНТАКТ", contactTitle: "Раскажыце, што вас тармозіць.",
        contactIntro: "Аднаго паведамлення дастаткова. На працягу працоўнага дня вам адкажа адзін з заснавальнікаў — звычайна з прапановай скоўпу аўдыту, а не з продажным пітчам.",
        orEmail: "АБО НАПІШЫЦЕ НАМ НАЎПРОСТ",
        sentMsg: "ВАША ПАШТОВАЯ ПРАГРАМА МУСІЛА АДКРЫЦЦА З ГАТОВЫМ ПАВЕДАМЛЕННЕМ — ЗАСТАЛОСЯ НАЦІСНУЦЬ «АДПРАВІЦЬ». КАЛІ НЕ, ПІШЫЦЕ НА CONTACT@CUCLAU.DE.",
        nameL: "ІМЯ", emailL: "ПРАЦОЎНЫ EMAIL", msgL: "ШТО ВАМ ПАТРЭБНА?",
        namePh: "Ваша імя", emailPh: "you@company.com", msgPh: "У адным-двух сказах: што павінна рухацца хутчэй?", send: "Адправіць",
        copyright: "© 2026 CUCLAU.DE · AI-FIRST РАСПРАЦОЎКА І ТРАНСФАРМАЦЫЯ",
        services: [
          { num: "01 / АЎДЫТ", title: "AI-аўдыт", desc: "Два тыдні ў вашых рэпазіторыях, пайплайнах і тыкетах. Вы атрымаеце ранжыраваны спіс мэтаў аўтаматызацыі з ацэнкай эканоміі і прыкладным коштам укаранення для кожнай." },
          { num: "02 / АЎТАМАТЫЗАЦЫЯ", title: "Аўтаматызацыя працэсаў", desc: "Будуем тое, што знайшоў аўдыт: аўтаматызаваныя пайплайны пастаўкі, код-рэўю, тэсты і бізнес-працэсы вакол іх. Агенты там, дзе яны акупляюцца, звычайныя скрыпты ва ўсіх астатніх месцах." },
          { num: "03 / ІНФРА", title: "Гатоўнасць інфраструктуры", desc: "Доступ да мадэляў, падключэнне дадзеных, маніторынг і кантроль выдаткаў, каб AI-сістэмы працавалі і пасля перадачы." }
        ],
        methods: [
          { tag: "SDD", title: "Spec-Driven Development", desc: "Спачатку пішам спецыфікацыю, потым трымаем згенераваны код у адпаведнасці з ёй. Калі патрабаванні мяняюцца, рэгенеруем па новай спецыфікацыі замест латання, і кодавая база не дрэйфуе ад дамоўленага." },
          { tag: "AGENTIC FLOW", title: "Агентныя воркфлоў", desc: "Пайплайны AI-агентаў, якія плануюць, выконваюць і правяраюць працу. Вашы людзі ацэньваюць вынікі і прымаюць рашэнні, а не перадрукоўваюць дадзеныя паміж інструментамі." },
          { tag: "RAG", title: "Retrieval-Augmented сістэмы", desc: "Падключаем мадэлі да вашых дакументаў, тыкетаў і баз дадзеных, каб адказы ішлі ад ведаў вашай кампаніі, а не з здагадак мадэлі." },
          { tag: "MCP", title: "Інтэграцыя інструментаў", desc: "Адзін стандартны пратакол паміж мадэлямі і вашымі CRM, ERP і CI/CD. Заменіце потым інструмент або мадэль — інтэграцыя перажыве." },
          { tag: "EVALS", title: "Evals і Guardrails", desc: "Перш чым AI-паводзіны трапляюць у прадакшэн, яны мусяць прайсці тэставы набор з крытэрыямі, якія мы ўзгадняем разам. Тое, што нельга вымераць, не выпускаецца." },
          { tag: "CONTEXT ENG", title: "Context Engineering", desc: "Промпты, памяць і паток дадзеных, спраектаваныя як адна сістэма. Па нашым досведзе, менавіта тут большая частка розніцы паміж эфектнай дэмкай і тым, што працуе і праз паўгода." }
        ],
        steps: [
          { num: "01", title: "Аўдыт", desc: "Два тыдні ўнутры вашых працэсаў, рэпазіторыяў і тыкетаў. Вынік — ранжыраваная карта мэтаў аўтаматызацыі з чаканай эканоміяй па кожнай." },
          { num: "02", title: "Блюпрынт", desc: "Мэтавая архітэктура і парадак укаранення: што мяняецца першым, ад чаго гэта залежыць і колькі каштуе кожны крок." },
          { num: "03", title: "Аўтаматызацыя", desc: "Будуем і запускаем пайплайны, агенты і інтэграцыі з блюпрынта, потым вядзём іх побач з вашай камандай, пакуль яны не трымаюць рэальную нагрузку." },
          { num: "04", title: "Маштабаванне", desc: "Перадача, навучанне і маніторынг з адной мэтай: каб мы вам больш не былі патрэбныя." }
        ],
        edge: [
          { tag: "ДЗЕНЬ 1", title: "AI-first з заснавання", desc: "Кожны працэс, інструмент і найм тут выбіраліся ўжо з AI у працоўным цыкле. Старога спосабу працы, ад якога трэба адвучвацца, проста не было." },
          { tag: "ІДЭЯ → ПРОД", title: "Увесь шлях, адна каманда", desc: "Вы тлумачыце бізнес-праблему адзін раз. Слухаюць яе тыя ж людзі, якія потым спраектуюць, збудуюць і задэплояць рашэнне." },
          { tag: "ГАЛІНЫ", title: "Крос-галіновая глыбіня", desc: "На ўсіх разам у нас за плячыма сістэмы ў фінтэху, лагістыцы, рытэйле, медыцыне і вытворчасці. Патэрны з адной галіны зноў і зноў акупляюцца ў наступнай." },
          { tag: "TECH EDGE", title: "Заўсёды на перадавой", desc: "Новыя мадэлі, пратаколы і інструменты мы спрабуем праз тыдні пасля рэлізу. У кліенцкія праекты трапляе тое, што вытрымала нашу штодзённую працу." }
        ],
        stats: [
          { value: "−70%", label: "ЧАС ПАСТАЎКІ, АПОШНІЯ ПРАЕКТЫ" },
          { value: "−65%", label: "ВЫДАТКІ НА РАСПРАЦОЎКУ, АПОШНІЯ ПРАЕКТЫ" },
          { value: "10", label: "СЕНЬЁР-ІНЖЫНЕРАЎ, БЕЗ ПРАМЕЖКАВЫХ ЗВЁНАЎ" }
        ],
        team: [
          { num: "01", title: "Mikita Anisimau", desc: "CEO. Асабіста вызначае скоўп кожнага праекта і застаецца вашым кантактам да канца пастаўкі.", alt: "Mikita Anisimau, сузаснавальнік і CEO Cuclau.de" },
          { num: "02", title: "Leanid Kopats", desc: "CTO. Адказвае за архітэктуру і інжынерны бок кожнага аўдыту.", alt: "Leanid Kopats, сузаснавальнік і CTO Cuclau.de" },
          { num: "03", title: "Artur Klimovich", desc: "Chief AI Officer. Вырашае, якія мадэлі, агенты і пратаколы трапляюць у кліенцкую працу.", alt: "Artur Klimovich, сузаснавальнік і Chief AI Officer Cuclau.de" },
          { num: "04", title: "Andrei Bahdanovich", desc: "Chief Product Officer. Ператварае бізнес-праблемы ў спецыфікацыі, па якіх можна спытаць з інжынераў." },
          { num: "05", title: "Yauheni Bakhar", desc: "Chief Data Officer. Адказвае за пайплайны дадзеных, RAG-сістэмы і evals за ўсім, што мы выпускаем.", alt: "Yauheni Bakhar, сузаснавальнік і Chief Data Officer Cuclau.de" },
          { num: "+5", title: "…і яшчэ пяць інжынераў", desc: "Сеньёр-распрацоўшчыкі: бэкенд, фронтэнд, дадзеныя, інфраструктура. Ніякіх джуніёраў, якія вучацца за ваш кошт." }
        ],
        coverage: [
          { num: "A", title: "Праектнае кіраванне", desc: "Скоўп, рытм і пастаўка ад людзей, якія кожны тыдзень выпускаюць AI-сістэмы." },
          { num: "B", title: "Прадукт і дызайн", desc: "Стратэгія, UX і інтэрфейс, якія ператвараюць бізнес-ідэю ў прадукт, варты валідацыі." },
          { num: "C", title: "Распрацоўка", desc: "Spec-driven, агентная інжынерыя, якая трымаецца ў прадакшэне." },
          { num: "D", title: "Data і ML", desc: "Пайплайны, мадэлі, RAG і evals. Слой інтэлекту, які мы будуем і потым сапраўды вымяраем." },
          { num: "E", title: "Інфраструктура", desc: "Воблака, CI/CD і маніторынг ад першага дэплою да штодзённай эксплуатацыі." },
          { num: "F", title: "QA", desc: "Аўтатэсты, evals паводзін AI і рэлізныя гейты на ўсё, што мы выпускаем." }
        ]
      },
      pl: {
        badge: "TRANSFORMACJA AI W RĘKACH INŻYNIERÓW",
        heroA: "Oprogramowanie zbudowane od nowa na fundamencie ", heroHl: "AI-first", heroB: ".",
        heroP: "Jesteśmy dziesiątką senior inżynierów. Znajdujemy miejsca, w których Twój development traci czas i pieniądze, i przebudowujemy je wokół AI. Projekt zaczyna się dwutygodniowym audytem, a kończy automatyzacją działającą na produkcji.",
        cta: "Zamów dwutygodniowy audyt", heroStats: "Odpowiadają te same osoby, które potem wykonają pracę.",
        servicesKicker: "/ USŁUGI", servicesTitle: "Co robimy",
        methodKicker: "/ METODA", methodTitle: "Jak budujemy", methodIntro: "Sześć praktyk, z których korzystamy w każdym projekcie, i co każda z nich oznacza dla Ciebie w praktyce.",
        gapKicker: "/ LUKA", gapTitle: "Ile kosztuje czekanie",
        gapIntro: "Kształt jest ten sam w każdym audycie: koszty obecnego procesu rosną dalej, a zautomatyzowany po krótkim rozbiegu się wypłaszcza. Jak szeroka zrobi się luka, zależy od firmy — i właśnie to mierzy audyt.",
        gapLine1: "OBECNY PROCES", gapLine2: "PO AUTOMATYZACJI", gapLine3: "LUKA TO TWÓJ POTENCJAŁ",
        gapX0: "MIESIĄC 0", gapY: "WZGLĘDNE KOSZTY OPERACYJNE",
        gapNote: "KRZYWA JEST POGLĄDOWA. AUDYT NANIESIE NA TE OSIE TWOJE WŁASNE LICZBY.",
        processKicker: "/ PROCES", processTitle: "Jak przebiega transformacja",
        edgeKicker: "/ PRZEWAGA", edgeTitle: "AI-natywni od pierwszego dnia. Od pomysłu do produkcji — jeden zespół.",
        edgeIntro: "Cuclau.de założyło pięciu inżynierów, którzy latami dostarczali oprogramowanie po staremu i uznali, że podejście AI-first zasługuje na firmę zbudowaną wokół niego od zera. Te same dziesięć osób prowadzi surowy pomysł przez architekturę, budowę i produkcję — w fintechu, logistyce, handlu, ochronie zdrowia i produkcji przemysłowej.",
        teamKicker: "/ ZESPÓŁ", teamTitle: "Z kim będziesz pracować",
        teamIntro: "Cuclau.de to dziesięć osób, bez account managerów pośrodku. Ta piątka założyła firmę; resztę poznasz z imienia w pierwszym tygodniu.",
        statsNote: "ZMIERZONE NA NASZYCH DOTYCHCZASOWYCH PROJEKTACH. AUDYT OSZACUJE, CO TO SAMO PODEJŚCIE DA NA TWOIM STACKU.",
        coverageKicker: "/ POKRYCIE", coverageTitle: "Wszystko pokryte. Jeden zespół.",
        coverageIntro: "Każda dyscyplina, której potrzebuje projekt, siedzi w tych samych dziesięciu osobach: zarządzanie projektem, produkt, development, dane, infrastruktura i QA. Niczego nie zlecamy podwykonawcom i nic nie wpada w luki między dostawcami.",
        contactKicker: "/ KONTAKT", contactTitle: "Powiedz nam, co Cię spowalnia.",
        contactIntro: "Jedna wiadomość wystarczy. W ciągu dnia roboczego odpowie Ci jeden z założycieli — zwykle z propozycją zakresu audytu, a nie pitchem sprzedażowym.",
        orEmail: "LUB NAPISZ DO NAS BEZPOŚREDNIO",
        sentMsg: "TWÓJ PROGRAM POCZTOWY POWINIEN SIĘ WŁAŚNIE OTWORZYĆ Z GOTOWĄ WIADOMOŚCIĄ — WYSTARCZY WYSŁAĆ. JEŚLI NIE, NAPISZ NA CONTACT@CUCLAU.DE.",
        nameL: "IMIĘ", emailL: "SŁUŻBOWY E-MAIL", msgL: "CZEGO POTRZEBUJESZ?",
        namePh: "Twoje imię", emailPh: "ty@firma.pl", msgPh: "W jednym-dwóch zdaniach: co ma działać szybciej?", send: "Wyślij",
        copyright: "© 2026 CUCLAU.DE · AI-FIRST DEVELOPMENT & TRANSFORMACJA",
        services: [
          { num: "01 / AUDYT", title: "Audyt AI", desc: "Dwa tygodnie w Twoich repozytoriach, pipeline'ach i ticketach. Dostajesz rankingową listę celów automatyzacji, każdy z szacowaną oszczędnością i przybliżonym kosztem wdrożenia." },
          { num: "02 / AUTOMATYZACJA", title: "Automatyzacja procesów", desc: "Budujemy to, co znalazł audyt: zautomatyzowane pipeline'y dostarczania, code review, testy i procesy biznesowe wokół nich. Agenty tam, gdzie na siebie zarabiają, zwykłe skrypty wszędzie indziej." },
          { num: "03 / INFRA", title: "Gotowość infrastruktury", desc: "Dostęp do modeli, podłączenie danych, monitoring i kontrola kosztów, żeby systemy AI działały także po przekazaniu." }
        ],
        methods: [
          { tag: "SDD", title: "Spec-Driven Development", desc: "Najpierw piszemy specyfikację i do niej trzymamy wygenerowany kod. Gdy wymagania się zmieniają, regenerujemy według nowej specyfikacji zamiast łatać, więc kod nigdy nie odpływa od ustaleń." },
          { tag: "AGENTIC FLOW", title: "Workflow agentowe", desc: "Pipeline'y agentów AI, które planują, wykonują i sprawdzają pracę. Twoi ludzie oceniają wyniki i podejmują decyzje, zamiast przepisywać dane między narzędziami." },
          { tag: "RAG", title: "Systemy Retrieval-Augmented", desc: "Podłączamy modele do Twoich dokumentów, ticketów i baz danych, więc odpowiedzi pochodzą z wiedzy Twojej firmy, a nie z domysłów modelu." },
          { tag: "MCP", title: "Integracja narzędzi i systemów", desc: "Jeden standardowy protokół między modelami a Twoim CRM, ERP i CI/CD. Wymienisz później narzędzie albo model, a integracja przetrwa." },
          { tag: "EVALS", title: "Evals i Guardrails", desc: "Zanim zachowanie AI trafi na produkcję, musi przejść zestaw testów z kryteriami, które ustalamy wspólnie. Czego nie da się zmierzyć, tego nie wdrażamy." },
          { tag: "CONTEXT ENG", title: "Context Engineering", desc: "Prompty, pamięć i przepływ danych zaprojektowane jako jeden system. Z naszego doświadczenia to właśnie tu leży większość różnicy między efektownym demo a czymś, co działa w szóstym miesiącu." }
        ],
        steps: [
          { num: "01", title: "Audyt", desc: "Dwa tygodnie w Twoich procesach, repozytoriach i ticketach. Dostajesz rankingową mapę celów automatyzacji z oczekiwaną oszczędnością dla każdego." },
          { num: "02", title: "Blueprint", desc: "Architektura docelowa i kolejność wdrożenia: co zmienia się najpierw, od czego to zależy i ile kosztuje każdy krok." },
          { num: "03", title: "Automatyzacja", desc: "Budujemy i wdrażamy pipeline'y, agenty i integracje z blueprintu, potem prowadzimy je obok Twojego zespołu, aż wytrzymają realne obciążenie." },
          { num: "04", title: "Skalowanie", desc: "Przekazanie, szkolenie i monitoring, z jednym celem: żeby nasza obecność przestała być potrzebna." }
        ],
        edge: [
          { tag: "DZIEŃ 1", title: "AI-first od założenia", desc: "Każdy proces, narzędzie i rekrutacja były tu dobierane z AI już w obiegu pracy. Nigdy nie było starego sposobu pracy, którego trzeba by się oduczać." },
          { tag: "POMYSŁ → PROD", title: "Cała droga, jeden zespół", desc: "Problem biznesowy tłumaczysz raz. Słuchają go te same osoby, które potem zaprojektują, zbudują i wdrożą rozwiązanie." },
          { tag: "BRANŻE", title: "Głębia międzybranżowa", desc: "Razem mamy za sobą systemy w fintechu, logistyce, handlu, ochronie zdrowia i produkcji. Wzorce z jednej branży raz za razem procentują w kolejnej." },
          { tag: "TECH EDGE", title: "Zawsze na froncie", desc: "Nowe modele, protokoły i narzędzia testujemy tygodnie po premierze. Do projektów klienckich trafia to, co przetrwało naszą codzienną pracę." }
        ],
        stats: [
          { value: "−70%", label: "CZAS DOSTARCZENIA, OSTATNIE PROJEKTY" },
          { value: "−65%", label: "KOSZTY DEVELOPMENTU, OSTATNIE PROJEKTY" },
          { value: "10", label: "SENIOR INŻYNIERÓW, ZERO WARSTW POŚREDNICH" }
        ],
        team: [
          { num: "01", title: "Mikita Anisimau", desc: "CEO. Osobiście ustala zakres każdego projektu i pozostaje Twoim kontaktem aż do dostarczenia.", alt: "Mikita Anisimau, współzałożyciel i CEO Cuclau.de" },
          { num: "02", title: "Leanid Kopats", desc: "CTO. Odpowiada za architekturę i inżynierską stronę każdego audytu.", alt: "Leanid Kopats, współzałożyciel i CTO Cuclau.de" },
          { num: "03", title: "Artur Klimovich", desc: "Chief AI Officer. Decyduje, które modele, agenty i protokoły trafiają do pracy dla klientów.", alt: "Artur Klimovich, współzałożyciel i Chief AI Officer Cuclau.de" },
          { num: "04", title: "Andrei Bahdanovich", desc: "Chief Product Officer. Zamienia problemy biznesowe w specyfikacje, z których można rozliczyć inżynierów." },
          { num: "05", title: "Yauheni Bakhar", desc: "Chief Data Officer. Odpowiada za pipeline'y danych, systemy RAG i evals za każdym systemem, który wdrażamy.", alt: "Yauheni Bakhar, współzałożyciel i Chief Data Officer Cuclau.de" },
          { num: "+5", title: "…i pięcioro kolejnych inżynierów", desc: "Senior developerzy: backend, frontend, dane i infrastruktura. Żadnych juniorów uczących się na Twój koszt." }
        ],
        coverage: [
          { num: "A", title: "Zarządzanie projektem", desc: "Zakres, rytm i dostarczanie, prowadzone przez ludzi, którzy co tydzień wdrażają systemy AI." },
          { num: "B", title: "Produkt i design", desc: "Strategia, UX i interfejs, które zamieniają pomysł biznesowy w produkt wart walidacji." },
          { num: "C", title: "Development", desc: "Inżynieria spec-driven, wspierana agentami, trzymająca poziom produkcyjny." },
          { num: "D", title: "Data i ML", desc: "Pipeline'y, modele, RAG i evals. Warstwa inteligencji, zbudowana i potem faktycznie mierzona." },
          { num: "E", title: "Infrastruktura", desc: "Chmura, CI/CD i monitoring, od pierwszego wdrożenia po codzienną eksploatację." },
          { num: "F", title: "QA", desc: "Automatyczne testy, evals zachowań AI i bramki release'owe dla wszystkiego, co wdrażamy." }
        ]
      }
};

var I18N_META = {
  "de": {
    "title": "Cuclau.de — AI-First Engineering & KI-Transformation",
    "description": "Zehn Senior-Ingenieure finden, wo Ihre Softwareentwicklung Zeit und Geld verliert, und bauen diese Stellen um KI herum neu. Erst ein zweiwöchiges Audit, dann Automatisierung in Produktion.",
    "ogTitle": "Cuclau.de — AI-First Engineering",
    "ogDescription": "KI-Audit, Workflow-Automatisierung und Infrastruktur-Readiness von einem zehnköpfigen Senior-Team. Am Anfang steht ein zweiwöchiges Audit.",
    "ogImageAlt": "Cuclau.de — Software, neu gebaut auf einem AI-first Fundament."
  },
  "by": {
    "title": "Cuclau.de — AI-First інжынерыя і трансфармацыя",
    "description": "Дзесяць сеньёр-інжынераў знаходзяць, дзе ваша распрацоўка губляе час і грошы, і перабудоўваюць гэтыя месцы вакол AI. Спачатку двухтыднёвы аўдыт, потым аўтаматызацыя ў прадакшэне.",
    "ogTitle": "Cuclau.de — AI-First Engineering",
    "ogDescription": "AI-аўдыт, аўтаматызацыя працэсаў і гатоўнасць інфраструктуры ад каманды з дзесяці сеньёраў. Усё пачынаецца з двухтыднёвага аўдыту.",
    "ogImageAlt": "Cuclau.de — праграмнае забеспячэнне, перабудаванае на AI-first аснове."
  },
  "pl": {
    "title": "Cuclau.de — AI-First Engineering i transformacja AI",
    "description": "Dziesięciu senior inżynierów znajduje, gdzie Twój development traci czas i pieniądze, i przebudowuje te miejsca wokół AI. Najpierw dwutygodniowy audyt, potem automatyzacja na produkcji.",
    "ogTitle": "Cuclau.de — AI-First Engineering",
    "ogDescription": "Audyt AI, automatyzacja procesów i gotowość infrastruktury od dziesięcioosobowego zespołu seniorów. Wszystko zaczyna się od dwutygodniowego audytu.",
    "ogImageAlt": "Cuclau.de — oprogramowanie zbudowane od nowa na fundamencie AI-first."
  }
};

// 'by' is Belarusian; its BCP-47 tag is 'be' (BY is the country code). The
// switcher label / URL directory stays 'by' to match the design.
var HTML_LANG = { en: 'en', de: 'de', by: 'be', pl: 'pl' };

module.exports = { I18N: I18N, META: I18N_META, HTML_LANG: HTML_LANG };
