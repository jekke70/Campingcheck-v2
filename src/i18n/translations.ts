import type { ChecklistCategoryId, LanguageCode } from '../types';

export interface LanguageMeta {
  code: LanguageCode;
  flag: string;
  short: string;
  nativeName: string;
}

export const LANGUAGES: LanguageMeta[] = [
  { code: 'sv', flag: '🇸🇪', short: 'SV', nativeName: 'Svenska' },
  { code: 'de', flag: '🇩🇪', short: 'DE', nativeName: 'Deutsch' },
  { code: 'en', flag: '🇬🇧', short: 'EN', nativeName: 'English' },
  { code: 'es', flag: '🇪🇸', short: 'ES', nativeName: 'Español' },
  { code: 'fr', flag: '🇫🇷', short: 'FR', nativeName: 'Français' },
  { code: 'nl', flag: '🇳🇱', short: 'NL', nativeName: 'Nederlands' },
  { code: 'it', flag: '🇮🇹', short: 'IT', nativeName: 'Italiano' },
];

export interface PrivacySection {
  heading: string;
  body: string;
}

export interface TranslationBundle {
  appName: string;
  brandTitle: string;
  headerSubtitle: string;
  tagline: string;
  heroTitle: string;
  heroSubtitle: string;
  continueAsGuest: string;
  signInWithGoogle: string;
  guestHint: string;
  syncHint: string;
  authError: string;
  signedInAs: string;
  guestModeLabel: string;
  signOut: string;
  syncActive: string;
  tabs: {
    checklist: string;
    slalom: string;
    moreApps: string;
  };
  theme: {
    day: string;
    night: string;
    summer: string;
    winter: string;
    switchTheme: string;
  };
  filters: {
    title: string;
    collapse: string;
    expand: string;
    vehicle: string;
    caravan: string;
    motorhome: string;
    campType: string;
    overnight: string;
    overnightSub: string;
    extended: string;
    extendedSub: string;
    seasonal: string;
    seasonalSub: string;
    season: string;
    summer: string;
    winter: string;
    seasonalMode: string;
    visitMode: string;
    startEndMode: string;
    phase: string;
    arrival: string;
    departure: string;
    phaseVisitArrival: string;
    phaseVisitDeparture: string;
    phaseSeasonStart: string;
    phaseSeasonEnd: string;
  };
  checklist: {
    progressLabel: string;
    doneCount: string;
    allDoneTitle: string;
    allDoneSubtitle: string;
    importantBadge: string;
    winterBadge: string;
    addCustomTitle: string;
    addCustomPlaceholder: string;
    markImportant: string;
    addButton: string;
    deleteCustom: string;
    resetView: string;
    resetAll: string;
    confirmResetViewTitle: string;
    confirmResetViewBody: string;
    confirmResetAllTitle: string;
    confirmResetAllBody: string;
    cancel: string;
    confirm: string;
    emptyCustomHint: string;
    categories: Record<ChecklistCategoryId, string>;
  };
  slalom: {
    title: string;
    subtitle: string;
    selectVehicle: string;
    motorhomeTitle: string;
    motorhomeDesc: string;
    caravanTitle: string;
    caravanDesc: string;
    score: string;
    best: string;
    speed: string;
    startGame: string;
    playAgain: string;
    pause: string;
    resume: string;
    pausedTitle: string;
    gameOverTitle: string;
    newRecord: string;
    passedRigs: string;
    soundOn: string;
    soundOff: string;
    controlsHint: string;
    steerLeft: string;
    steerRight: string;
  };
  menu: {
    openMenu: string;
    account: string;
    donate: string;
    about: string;
    privacy: string;
    installApp: string;
    installIOS: string;
  };
  donate: {
    buttonLabel: string;
    bannerTitle: string;
    bannerBody: string;
    bannerCta: string;
    dismiss: string;
  };
  about: {
    title: string;
    versionLabel: string;
    description: string;
    developedBy: string;
    supportText: string;
    privacyLink: string;
    close: string;
  };
  privacy: {
    title: string;
    updated: string;
    backToApp: string;
    close: string;
    intro: string;
    sections: PrivacySection[];
  };
  pwa: {
    offlineBanner: string;
    installModalTitle: string;
    installModalSubtitle: string;
    offlineNote: string;
    iosTitle: string;
    iosStep1: string;
    iosStep2: string;
    androidTitle: string;
    androidStep1: string;
    androidStep2: string;
    desktopTitle: string;
    desktopStep1: string;
    close: string;
  };
  companion: {
    name: string;
    shortDesc: string;
    description: string;
    openButton: string;
  };
  ecosystem: {
    title: string;
    subtitle: string;
    activeLabel: string;
    openApp: string;
    apps: Array<{
      id:
        | 'campsiteSwe'
        | 'resedagbok'
        | 'batteri'
        | 'koket'
        | 'lastvikt'
        | 'helgtips'
        | 'campingCheck'
        | 'quiz'
        | 'campingchefen'
        | 'packnsurvive';
      name: string;
      url: string;
      description: string;
      active?: boolean;
    }>;
  };
  coffee: {
    footerButton: string;
    modalTitle: string;
    modalBody: string;
    ctaButton: string;
    close: string;
  };
  footer: {
    copyright: string;
    campsiteSwe: string;
  };
}

export const TRANSLATIONS: Record<LanguageCode, TranslationBundle> = {
  sv: {
    appName: 'CampingCheck',
    brandTitle: 'Crazy Camper: CampingCheck',
    headerSubtitle: 'Smarta avfärds- och ankomstkontroller till och från camping, ställplats & övernattningsplats',
    tagline: 'Smarta avfärds- och ankomstkontroller till och från camping, ställplats & övernattningsplats',
    heroTitle: 'Slipp glömma stödben, gasol eller avtappning.',
    heroSubtitle:
      'Smarta avfärds- och ankomstkontroller till och från camping, ställplats & övernattningsplats — för husvagn och husbil sommar & vinter, plus minispelet Camping Slalom på 7 språk.',
    continueAsGuest: 'Fortsätt som gäst',
    signInWithGoogle: 'Logga in med Google',
    guestHint: 'Allt sparas lokalt i din webbläsare utan konto.',
    syncHint: 'Valfri Google-inloggning synkar checklista, egna punkter & slalomrekord mellan enheter.',
    authError: 'Inloggningen avbröts eller misslyckades. Försök igen eller fortsätt som gäst.',
    signedInAs: 'Inloggad som',
    guestModeLabel: 'Gästläge (lokalt)',
    signOut: 'Logga ut',
    syncActive: 'Molnsynk aktiv',
    tabs: {
      checklist: 'Checklista',
      slalom: 'Minispel: Camping Slalom',
      moreApps: 'Fler Crazy Camper-appar',
    },
    theme: {
      day: 'Dag',
      night: 'Natt',
      summer: 'Sommar',
      winter: 'Vinter',
      switchTheme: 'Byt ljust/mörkt läge',
    },
    filters: {
      title: 'Inställningar för din camping',
      collapse: 'Dölj filter',
      expand: 'Visa filter',
      vehicle: 'Fordon',
      caravan: 'Husvagn',
      motorhome: 'Husbil',
      campType: 'Typ av camping',
      overnight: 'Endygn',
      overnightSub: 'Ställplats',
      extended: 'Långliggare',
      extendedSub: 'Veckor',
      seasonal: 'Säsong',
      seasonalSub: 'Säsongsplats',
      season: 'Årstid',
      summer: 'Sommar',
      winter: 'Vinter',
      seasonalMode: 'Säsongsläge',
      visitMode: 'Besök / Lämna kvar',
      startEndMode: 'Säsongsstart / Slut',
      phase: 'Fas',
      arrival: 'Ankomst',
      departure: 'Avfärd',
      phaseVisitArrival: 'Ankomst (besök)',
      phaseVisitDeparture: 'Lämna kvar vagnen',
      phaseSeasonStart: 'Säsongsstart',
      phaseSeasonEnd: 'Säsongsslut',
    },
    checklist: {
      progressLabel: 'Avklarat',
      doneCount: 'klara',
      allDoneTitle: 'Snyggt jobbat! Allt är avbockat.',
      allDoneSubtitle: 'Du är helt klar med den här fasen — njut av campinglivet eller rulla tryggt vidare.',
      importantBadge: 'Viktigt',
      winterBadge: 'Vinter',
      addCustomTitle: 'Lägg till egen punkt',
      addCustomPlaceholder: 'T.ex. Ta med grillkol eller kolla markisremmar...',
      markImportant: 'Viktigt',
      addButton: 'Lägg till',
      deleteCustom: 'Ta bort punkt',
      resetView: 'Nollställ bockar (denna vy)',
      resetAll: 'Nollställ alla checklistor',
      confirmResetViewTitle: 'Nollställ bockar i denna vy?',
      confirmResetViewBody: 'Alla avbockningar i den aktuella listan rensas. Dina egna punkter finns kvar.',
      confirmResetAllTitle: 'Nollställ alla checklistor?',
      confirmResetAllBody: 'Alla avbockningar i samtliga vyer och kombinationer rensas. Dina egna punkter behålls.',
      cancel: 'Avbryt',
      confirm: 'Nollställ',
      emptyCustomHint: 'Inga egna punkter tillagda för just den här kombinationen ännu.',
      categories: {
        pitchSetup: 'Plats & Uppställning',
        seasonalSetup: 'Säsongsuppställning',
        utilities: 'El, Gasol & Vatten',
        heatingWinter: 'Värme & Vintersäkerhet',
        interiorGear: 'Invändigt & Utrustning',
        hitchSafety: 'Koppling & Trafiksäkerhet',
        custom: 'Egna punkter',
      },
    },
    slalom: {
      title: 'Camping Slalom',
      subtitle: 'Kör slalom mellan parkerade husbilar och husvagnar utan att repa lacken.',
      selectVehicle: 'Välj ekipage',
      motorhomeTitle: 'Husbil',
      motorhomeDesc: 'Smidig och direkt styrning',
      caravanTitle: 'Husvagn',
      caravanDesc: 'Längre ekipage med ledad släpfysik',
      score: 'Passerade',
      best: 'Rekord',
      speed: 'Fart',
      startGame: 'Starta rundan',
      playAgain: 'Spela igen',
      pause: 'Paus',
      resume: 'Fortsätt',
      pausedTitle: 'Pausad',
      gameOverTitle: 'Aj då! Krock på campingen',
      newRecord: 'Nytt rekord!',
      passedRigs: 'passerade ekipage',
      soundOn: 'Ljud på',
      soundOff: 'Ljud av',
      controlsHint: 'Styr med fingret på banan, knapparna nedan eller piltangenter / A–D.',
      steerLeft: 'Vänster',
      steerRight: 'Höger',
    },
    menu: {
      openMenu: 'Meny',
      account: 'Konto & synk',
      donate: 'Donera',
      about: 'Om CampingCheck',
      privacy: 'Integritet & villkor',
      installApp: 'Installera app',
      installIOS: 'Lägg till på hemskärmen',
    },
    donate: {
      buttonLabel: 'Donera',
      bannerTitle: 'Gillar du CampingCheck?',
      bannerBody: 'Appen är helt fri från annonser och spårning. Bjud gärna utvecklaren på en kopp campingkaffe!',
      bannerCta: 'Stöd med en gåva',
      dismiss: 'Stäng',
    },
    about: {
      title: 'Om CampingCheck',
      versionLabel: 'Version 1.0',
      description:
        'CampingCheck är till för smarta avfärds- och ankomstkontroller till och från camping, ställplats & övernattningsplats — för husvagn och husbil året runt, plus minispelet Camping Slalom.',
      developedBy: 'Utvecklad av Crazy Camper 2026.',
      supportText: 'Vill du stötta fortsatt utveckling och drift på campingcheck.crazycamper.org?',
      privacyLink: 'Läs integritetspolicy & användarvillkor',
      close: 'Stäng',
    },
    privacy: {
      title: 'Integritetspolicy & användarvillkor',
      updated: 'Uppdaterad 2026 · campingcheck.crazycamper.org',
      backToApp: 'Tillbaka till CampingCheck',
      close: 'Stäng',
      intro:
        'Din integritet är viktig för oss. CampingCheck är 100 % gratis, reklamfri, utan tredjepartsspårning och utan försäljning av personuppgifter.',
      sections: [
        {
          heading: '1. Gästläge och lokal lagring',
          body: 'När du använder CampingCheck som gäst sparas alla dina avbockade checklistepunkter, egna punkter, språkval, årstidstema, fordonsval samt slalomrekord enbart lokalt i din webbläsares localStorage på din egen enhet. Ingen data skickas till någon server i gästläge.',
        },
        {
          heading: '2. Valfri Google-inloggning och molnsynkning',
          body: 'Om du aktivt väljer att logga in med Google används Firebase Authentication och Cloud Firestore enbart för att identifiera ditt konto och synkronisera dina egna inställningar, checklistor och rekord mellan dina enheter. Varje inloggad användare kan endast läsa och ändra sin egen data.',
        },
        {
          heading: '3. Lokalt spelljud i Camping Slalom',
          body: 'Alla ljudeffekter i minispelet Camping Slalom syntetiseras lokalt direkt i din webbläsare med Web Audio API. Inga ljudfiler strömmas och ingen mikrofon används.',
        },
        {
          heading: '4. Frivilliga gåvor (Kort / Apple Pay / Google Pay)',
          body: 'Om du väljer att bjuda på en campingkaffe eller ge en valfri gåva öppnas en extern betalningssida (t.ex. Stripe med kort, Apple Pay och Google Pay) i en ny flik. Alla bidrag är helt frivilliga och CampingCheck hanterar eller lagrar aldrig kort- eller betalningsuppgifter.',
        },
        {
          heading: '5. Inga annonser eller spårning',
          body: 'Appen innehåller inga annonsnätverk, inga analys- eller spårningsskript och inga marknadsföringscookies. Du kan när som helst rensa lokal data via din webbläsares inställningar eller logga ut från ditt Google-konto.',
        },
        {
          heading: '6. Användarvillkor & länkar till andra Crazy Camper-appar',
          body: 'CampingCheck tillhandahålls kostnadsfritt i befintligt skick som ett praktiskt stöd vid ankomst och avfärd. Du som förare och fordonsägare ansvarar alltid själv för trafiksäkerhet, gasol-, el- och fordonskontroller samt lokala regler. Länkar till övriga verktyg och spel inom Crazy Camper (crazycamper.org) öppnas i en ny flik och omfattas av respektive apps egna villkor och integritetspolicy.',
        },
      ],
    },
    pwa: {
      offlineBanner: 'Offlineläge — lokalt sparad data används.',
      installModalTitle: 'Installera CampingCheck',
      installModalSubtitle: 'Lägg till appen på hemskärmen så fungerar checklista och slalom även utan internet.',
      offlineNote: 'När appen är installerad öppnas den i helskärm och fungerar offline.',
      iosTitle: 'iPhone & iPad (Safari)',
      iosStep1: '1. Tryck på Dela-knappen (fyrkant med pil uppåt) längst ner i Safari.',
      iosStep2: '2. Skrolla ner och välj "Lägg till på hemskärmen" och sedan "Lägg till".',
      androidTitle: 'Android (Chrome)',
      androidStep1: '1. Tryck på menyknappen (tre prickar) uppe till höger i Chrome.',
      androidStep2: '2. Välj "Installera app" eller "Lägg till på startskärmen".',
      desktopTitle: 'Dator (Chrome / Edge)',
      desktopStep1: 'Klicka på installationsikonen längst till höger i adressfältet, eller öppna webbläsarmenyn och välj "Installera CampingCheck".',
      close: 'Stäng',
    },
    companion: {
      name: 'Campsite Swe',
      shortDesc: 'Campingplatser & ställplatser i Sverige & Europa',
      description: 'Hitta tusentals ställplatser & campingar i Sverige och Europa — med interaktiv karta, betyg, faciliteter och bokningslänkar.',
      openButton: 'Öppna Campsite Swe',
    },
    ecosystem: {
      title: 'Crazy Camper – Fler appar & spel',
      subtitle: 'Smarta verktyg och campingspel byggda för husbil, husvagn och skandinaviskt friluftsliv.',
      activeLabel: '✓ Du är här',
      openApp: 'Öppna',
      apps: [
        {
          id: 'campsiteSwe',
          name: 'Campsite Swe',
          url: 'https://app.crazycamper.org',
          description: 'Hitta tusentals svenska ställplatser, campingar & tömningsstationer.',
        },
        {
          id: 'resedagbok',
          name: 'Resedagboken & Karta',
          url: 'https://resedagbok.crazycamper.org',
          description: 'Logga dina campingresor, GPS-stopp, mil & minnen på en egen resekarta.',
        },
        {
          id: 'batteri',
          name: 'Fricamping- & Batterikalkylatorn',
          url: 'https://batteri.crazycamper.org',
          description: 'Räkna ut hur många dygn batteri, solceller & gasol räcker utan elstolpe.',
        },
        {
          id: 'koket',
          name: 'Campingköket',
          url: 'https://koket.crazycamper.org',
          description: 'Smarta recept för öppen eld, grill, Omnia & gasolspis på resan.',
        },
        {
          id: 'lastvikt',
          name: 'Lastvikts- & Totalviktskollen',
          url: 'https://lastvikt.crazycamper.org',
          description: 'Räkna ut exakt lastvikt i husbil, plåtis och husvagn.',
        },
        {
          id: 'helgtips',
          name: 'Vart ska vi åka i helgen?',
          url: 'https://slumpa.crazycamper.org',
          description: 'Snurra fram helgens perfekta campingmål med live-väder.',
        },
        {
          id: 'campingCheck',
          name: 'CampingCheck',
          url: 'https://campingcheck.crazycamper.org',
          description: 'Smarta avfärds- & ankomstkontroller till och från camping/ställplats samt Camping-slalom.',
          active: true,
        },
        {
          id: 'quiz',
          name: 'Stora Camping- & Husbilsquizet',
          url: 'https://quiz.crazycamper.org',
          description: '550+ frågor på 7 språk & månadstävling.',
        },
        {
          id: 'campingchefen',
          name: 'Crazy Camper: Campingchefen',
          url: 'https://campingchefen.crazycamper.org',
          description: 'Bygg och driv svenska campingplatser i ett mysigt tycoon-spel.',
        },
        {
          id: 'packnsurvive',
          name: 'Packa & Överlev',
          url: 'https://packnsurvive.crazycamper.org',
          description: 'Pussla ihop packningen i husbilen och klara vägäventyr.',
        },
      ],
    },
    coffee: {
      footerButton: 'Bjud på en campingkaffe',
      modalTitle: 'Bjud på en campingkaffe',
      modalBody:
        'Detta verktyg är 100 % gratis och reklamfritt. Om appen hjälpte dig på resan får du gärna bjuda på en kopp kaffe så kan vi bygga ännu fler smarta campingappar!',
      ctaButton: 'Ge en valfri gåva (Kort / Apple Pay / Google Pay)',
      close: 'Stäng',
    },
    footer: {
      copyright: '© 2026 Crazy Camper · CampingCheck',
      campsiteSwe: 'Campsite Swe',
    },
  },

  de: {
    appName: 'CampingCheck',
    brandTitle: 'Crazy Camper: CampingCheck',
    headerSubtitle: 'Smarte Abfahrts- & Ankunftskontrollen für Campingplatz, Stellplatz & Übernachtungsplatz',
    tagline: 'Smarte Abfahrts- & Ankunftskontrollen für Campingplatz, Stellplatz & Übernachtungsplatz',
    heroTitle: 'Nie wieder Stützen, Gas oder Wasserablass vergessen.',
    heroSubtitle:
      'Smarte Abfahrts- & Ankunftskontrollen zu und von Campingplatz, Stellplatz & Übernachtungsplatz — für Wohnwagen und Wohnmobil im Sommer & Winter, plus Camping Slalom in 7 Sprachen.',
    continueAsGuest: 'Als Gast fortfahren',
    signInWithGoogle: 'Mit Google anmelden',
    guestHint: 'Alles wird lokal im Browser gespeichert — ganz ohne Konto.',
    syncHint: 'Optionale Google-Anmeldung synchronisiert Checkliste, eigene Punkte & Rekord geräteübergreifend.',
    authError: 'Anmeldung abgebrochen oder fehlgeschlagen. Bitte erneut versuchen oder als Gast fortfahren.',
    signedInAs: 'Angemeldet als',
    guestModeLabel: 'Gastmodus (lokal)',
    signOut: 'Abmelden',
    syncActive: 'Cloud-Sync aktiv',
    tabs: {
      checklist: 'Checkliste',
      slalom: 'Minispiel: Camping Slalom',
      moreApps: 'Mehr Crazy Camper-Apps',
    },
    theme: {
      day: 'Tag',
      night: 'Nacht',
      summer: 'Sommer',
      winter: 'Winter',
      switchTheme: 'Hell-/Dunkelmodus wechseln',
    },
    filters: {
      title: 'Camping-Einstellungen',
      collapse: 'Filter ausblenden',
      expand: 'Filter anzeigen',
      vehicle: 'Fahrzeug',
      caravan: 'Wohnwagen',
      motorhome: 'Wohnmobil',
      campType: 'Camping-Art',
      overnight: 'Kurzstopp',
      overnightSub: 'Stellplatz',
      extended: 'Langzeit',
      extendedSub: 'Wochen',
      seasonal: 'Saison',
      seasonalSub: 'Saisonplatz',
      season: 'Jahreszeit',
      summer: 'Sommer',
      winter: 'Winter',
      seasonalMode: 'Saisonmodus',
      visitMode: 'Besuch / Stehenlassen',
      startEndMode: 'Saisonstart / Ende',
      phase: 'Phase',
      arrival: 'Ankunft',
      departure: 'Abfahrt',
      phaseVisitArrival: 'Ankunft (Besuch)',
      phaseVisitDeparture: 'Wagen stehenlassen',
      phaseSeasonStart: 'Saisonstart',
      phaseSeasonEnd: 'Saisonende',
    },
    checklist: {
      progressLabel: 'Erledigt',
      doneCount: 'fertig',
      allDoneTitle: 'Stark gemacht! Alles abgehakt.',
      allDoneSubtitle: 'Diese Phase ist komplett erledigt — genieße den Urlaub oder gute Fahrt!',
      importantBadge: 'Wichtig',
      winterBadge: 'Winter',
      addCustomTitle: 'Eigenen Punkt hinzufügen',
      addCustomPlaceholder: 'Z. B. Grillkohle einpacken oder Sturmband prüfen...',
      markImportant: 'Wichtig',
      addButton: 'Hinzufügen',
      deleteCustom: 'Punkt löschen',
      resetView: 'Häkchen zurücksetzen (Ansicht)',
      resetAll: 'Alle Checklisten zurücksetzen',
      confirmResetViewTitle: 'Häkchen dieser Ansicht zurücksetzen?',
      confirmResetViewBody: 'Alle Häkchen in der aktuellen Ansicht werden entfernt. Eigene Punkte bleiben erhalten.',
      confirmResetAllTitle: 'Alle Checklisten zurücksetzen?',
      confirmResetAllBody: 'Alle Häkchen in sämtlichen Ansichten werden entfernt. Eigene Punkte bleiben erhalten.',
      cancel: 'Abbrechen',
      confirm: 'Zurücksetzen',
      emptyCustomHint: 'Für diese Kombination wurden noch keine eigenen Punkte hinzugefügt.',
      categories: {
        pitchSetup: 'Stellplatz & Aufbau',
        seasonalSetup: 'Saisonaufbau',
        utilities: 'Strom, Gas & Wasser',
        heatingWinter: 'Heizung & Wintersicherheit',
        interiorGear: 'Innenraum & Ausrüstung',
        hitchSafety: 'Ankuppeln & Fahrsicherheit',
        custom: 'Eigene Punkte',
      },
    },
    slalom: {
      title: 'Camping Slalom',
      subtitle: 'Steuere im Slalom zwischen geparkten Wohnmobilen und Wohnwagen hindurch.',
      selectVehicle: 'Fahrzeug wählen',
      motorhomeTitle: 'Wohnmobil',
      motorhomeDesc: 'Wendig mit direkter Lenkung',
      caravanTitle: 'Wohnwagen',
      caravanDesc: 'Längeres Gespann mit Anhänger-Physik',
      score: 'Passiert',
      best: 'Rekord',
      speed: 'Tempo',
      startGame: 'Runde starten',
      playAgain: 'Nochmal spielen',
      pause: 'Pause',
      resume: 'Weiter',
      pausedTitle: 'Pausiert',
      gameOverTitle: 'Autsch! Blechschaden auf dem Platz',
      newRecord: 'Neuer Rekord!',
      passedRigs: 'passierte Fahrzeuge',
      soundOn: 'Ton an',
      soundOff: 'Ton aus',
      controlsHint: 'Steuern per Fingerziehen, Tasten unten oder Pfeiltasten / A–D.',
      steerLeft: 'Links',
      steerRight: 'Rechts',
    },
    menu: {
      openMenu: 'Menü',
      account: 'Konto & Sync',
      donate: 'Spenden',
      about: 'Über CampingCheck',
      privacy: 'Datenschutz & Bedingungen',
      installApp: 'App installieren',
      installIOS: 'Zum Home-Bildschirm',
    },
    donate: {
      buttonLabel: 'Spenden',
      bannerTitle: 'Gefällt dir CampingCheck?',
      bannerBody: 'Die App ist komplett werbe- und trackingfrei. Spendiere dem Entwickler gern einen Camping-Kaffee!',
      bannerCta: 'Mit einer Spende unterstützen',
      dismiss: 'Schließen',
    },
    about: {
      title: 'Über CampingCheck',
      versionLabel: 'Version 1.0',
      description:
        'CampingCheck bietet smarte Abfahrts- und Ankunftskontrollen zu und von Campingplatz, Stellplatz & Übernachtungsplatz — für Wohnwagen und Wohnmobil das ganze Jahr, plus Camping Slalom.',
      developedBy: 'Entwickelt von Crazy Camper 2026.',
      supportText: 'Möchtest du die Weiterentwicklung und den Betrieb auf campingcheck.crazycamper.org unterstützen?',
      privacyLink: 'Datenschutz & Nutzungsbedingungen lesen',
      close: 'Schließen',
    },
    privacy: {
      title: 'Datenschutz & Nutzungsbedingungen',
      updated: 'Aktualisiert 2026 · campingcheck.crazycamper.org',
      backToApp: 'Zurück zu CampingCheck',
      close: 'Schließen',
      intro:
        'Deine Privatsphäre ist uns wichtig. CampingCheck ist 100 % kostenlos, werbefrei, ohne Drittanbieter-Tracking und ohne Verkauf personenbezogener Daten.',
      sections: [
        {
          heading: '1. Gastmodus und lokale Speicherung',
          body: 'Im Gastmodus werden alle abgehakten Punkte, eigenen Punkte, Sprache, Saisonthema, Fahrzeugauswahl und Slalom-Highscore ausschließlich lokal im localStorage deines Browsers gespeichert. Es werden im Gastmodus keine Daten an einen Server übertragen.',
        },
        {
          heading: '2. Optionale Google-Anmeldung & Cloud-Synchronisation',
          body: 'Wenn du dich freiwillig mit Google anmeldest, nutzen wir Firebase Authentication und Cloud Firestore ausschließlich zur Anmeldung und Synchronisation deiner Einstellungen, Checklisten und Spielrekorde zwischen deinen Geräten. Jeder Nutzer kann nur auf seine eigenen Daten zugreifen.',
        },
        {
          heading: '3. Lokaler Spielton in Camping Slalom',
          body: 'Alle Soundeffekte in Camping Slalom werden direkt lokal im Browser über die Web Audio API erzeugt. Es werden keine Audiodateien gestreamt und kein Mikrofon verwendet.',
        },
        {
          heading: '4. Freiwillige Spenden (Karte / Apple Pay / Google Pay)',
          body: 'Wenn du uns auf einen Camping-Kaffee einlädst oder eine freiwillige Spende gibst, öffnet sich eine externe Zahlungsseite (z. B. Stripe mit Karte, Apple Pay und Google Pay) in einem neuen Tab. CampingCheck verarbeitet oder speichert keinerlei Zahlungs- oder Kartendaten.',
        },
        {
          heading: '5. Keine Werbung & kein Tracking',
          body: 'Es gibt keine Werbenetzwerke, keine Analyse-Tracker und keine Marketing-Cookies. Lokale Daten kannst du jederzeit in den Browser-Einstellungen löschen.',
        },
        {
          heading: '6. Nutzungsbedingungen & Links zu weiteren Crazy Camper-Apps',
          body: 'CampingCheck wird kostenlos „wie besehen“ als praktische Checklisten-Hilfe bereitgestellt. Für Verkehrssicherheit, Gas-, Strom- und Fahrzeugkontrollen sowie lokale Vorschriften bleibt stets der Fahrer bzw. Halter verantwortlich. Links zu anderen Crazy Camper-Apps (crazycamper.org) öffnen in einem neuen Tab und unterliegen den jeweiligen Richtlinien.',
        },
      ],
    },
    pwa: {
      offlineBanner: 'Offline-Modus — lokal gespeicherte Daten werden genutzt.',
      installModalTitle: 'CampingCheck installieren',
      installModalSubtitle: 'Füge die App zum Home-Bildschirm hinzu, um Checklisten und Slalom auch offline zu nutzen.',
      offlineNote: 'Nach der Installation startet die App im Vollbild und funktioniert ohne Internet.',
      iosTitle: 'iPhone & iPad (Safari)',
      iosStep1: '1. Tippe unten in Safari auf das Teilen-Symbol (Quadrat mit Pfeil nach oben).',
      iosStep2: '2. Scrolle nach unten, wähle „Zum Home-Bildschirm“ und tippe auf „Hinzufügen“.',
      androidTitle: 'Android (Chrome)',
      androidStep1: '1. Tippe oben rechts in Chrome auf das Menü-Symbol (drei Punkte).',
      androidStep2: '2. Wähle „App installieren“ oder „Zum Startbildschirm hinzufügen“.',
      desktopTitle: 'Computer (Chrome / Edge)',
      desktopStep1: 'Klicke rechts in der Adressleiste auf das Installieren-Symbol oder wähle im Browser-Menü „CampingCheck installieren“.',
      close: 'Schließen',
    },
    companion: {
      name: 'Campsite Swe',
      shortDesc: 'Camping- & Stellplätze in Schweden & Europa',
      description: 'Finde tausende Stellplätze & Campingplätze in Schweden und Europa — mit interaktiver Karte, Bewertungen, Ausstattung und Buchungslinks.',
      openButton: 'Campsite Swe öffnen',
    },
    ecosystem: {
      title: 'Crazy Camper – Mehr Apps & Spiele',
      subtitle: 'Smarte Tools und Camping-Spiele für Wohnmobil, Wohnwagen und nordisches Outdoor-Leben.',
      activeLabel: '✓ Du bist hier',
      openApp: 'Öffnen',
      apps: [
        {
          id: 'campsiteSwe',
          name: 'Campsite Swe',
          url: 'https://app.crazycamper.org',
          description: 'Finde tausende schwedische Stellplätze, Campingplätze & Entsorgungsstationen.',
        },
        {
          id: 'resedagbok',
          name: 'Reisetagebuch & Karte',
          url: 'https://resedagbok.crazycamper.org',
          description: 'Erfasse Campingreisen, GPS-Stopps, Kilometer & Erinnerungen auf deiner eigenen Reisekarte.',
        },
        {
          id: 'batteri',
          name: 'Autark- & Batterierechner',
          url: 'https://batteri.crazycamper.org',
          description: 'Berechne, wie viele Tage Batterie, Solar & Gas ohne Landstrom reichen.',
        },
        {
          id: 'koket',
          name: 'Die Campingküche',
          url: 'https://koket.crazycamper.org',
          description: 'Smarte Rezepte für offenes Feuer, Grill, Omnia & Gaskocher unterwegs.',
        },
        {
          id: 'lastvikt',
          name: 'Zuladungs- & Gesamtgewichtscheck',
          url: 'https://lastvikt.crazycamper.org',
          description: 'Berechne die genaue Zuladung in Wohnmobil, Kastenwagen und Wohnwagen.',
        },
        {
          id: 'helgtips',
          name: 'Wohin am Wochenende?',
          url: 'https://slumpa.crazycamper.org',
          description: 'Erwürfle das perfekte Wochenendziel mit Live-Wetter.',
        },
        {
          id: 'campingCheck',
          name: 'CampingCheck',
          url: 'https://campingcheck.crazycamper.org',
          description: 'Smarte Abfahrts- & Ankunftskontrollen für Camping/Stellplatz sowie Camping-Slalom.',
          active: true,
        },
        {
          id: 'quiz',
          name: 'Das große Camping- & Wohnmobilquiz',
          url: 'https://quiz.crazycamper.org',
          description: '550+ Fragen in 7 Sprachen & Monatswettbewerb.',
        },
        {
          id: 'campingchefen',
          name: 'Crazy Camper: Campingchefen',
          url: 'https://campingchefen.crazycamper.org',
          description: 'Baue und leite schwedische Campingplätze in einem gemütlichen Tycoon-Spiel.',
        },
        {
          id: 'packnsurvive',
          name: 'Packa & Överlev',
          url: 'https://packnsurvive.crazycamper.org',
          description: 'Puzzle das Gepäck ins Wohnmobil und meistere Straßenabenteuer.',
        },
      ],
    },
    coffee: {
      footerButton: 'Spendiere einen Camping-Kaffee',
      modalTitle: 'Spendiere einen Camping-Kaffee',
      modalBody:
        'Dieses Tool ist 100 % kostenlos und werbefrei. Wenn dir die App unterwegs geholfen hat, spendiere uns gern eine Tasse Kaffee, damit wir noch mehr smarte Camping-Apps bauen können!',
      ctaButton: 'Freiwillige Spende geben (Karte / Apple Pay / Google Pay)',
      close: 'Schließen',
    },
    footer: {
      copyright: '© 2026 Crazy Camper · CampingCheck',
      campsiteSwe: 'Campsite Swe',
    },
  },

  en: {
    appName: 'CampingCheck',
    brandTitle: 'Crazy Camper: CampingCheck',
    headerSubtitle: 'Smart departure & arrival checks to and from campsites, stopovers & overnight pitches',
    tagline: 'Smart departure & arrival checks to and from campsites, stopovers & overnight pitches',
    heroTitle: 'Never forget corner steadies, gas valves, or drain taps.',
    heroSubtitle:
      'Smart departure & arrival checks to and from campsites, stopovers & overnight pitches — for caravans and motorhomes in summer & winter, plus Camping Slalom in 7 languages.',
    continueAsGuest: 'Continue as guest',
    signInWithGoogle: 'Sign in with Google',
    guestHint: 'Everything saves locally in your browser with no account needed.',
    syncHint: 'Optional Google sign-in syncs your checklist, custom items & high score across devices.',
    authError: 'Sign-in was cancelled or failed. Try again or continue as a guest.',
    signedInAs: 'Signed in as',
    guestModeLabel: 'Guest mode (local)',
    signOut: 'Sign out',
    syncActive: 'Cloud sync active',
    tabs: {
      checklist: 'Checklist',
      slalom: 'Mini-game: Camping Slalom',
      moreApps: 'More Crazy Camper apps',
    },
    theme: {
      day: 'Day',
      night: 'Night',
      summer: 'Summer',
      winter: 'Winter',
      switchTheme: 'Toggle light/dark mode',
    },
    filters: {
      title: 'Camping setup filters',
      collapse: 'Hide filters',
      expand: 'Show filters',
      vehicle: 'Vehicle',
      caravan: 'Caravan',
      motorhome: 'Motorhome',
      campType: 'Camping style',
      overnight: 'Overnight',
      overnightSub: 'Stopover',
      extended: 'Extended',
      extendedSub: 'Weeks',
      seasonal: 'Seasonal',
      seasonalSub: 'Seasonal pitch',
      season: 'Season',
      summer: 'Summer',
      winter: 'Winter',
      seasonalMode: 'Seasonal mode',
      visitMode: 'Visit / Leave behind',
      startEndMode: 'Season start / End',
      phase: 'Phase',
      arrival: 'Arrival',
      departure: 'Departure',
      phaseVisitArrival: 'Arrival (visit)',
      phaseVisitDeparture: 'Leave pitch safely',
      phaseSeasonStart: 'Season start',
      phaseSeasonEnd: 'Season end',
    },
    checklist: {
      progressLabel: 'Completed',
      doneCount: 'done',
      allDoneTitle: 'Great job! Everything is checked off.',
      allDoneSubtitle: 'You are all set for this phase — relax at camp or enjoy a safe journey.',
      importantBadge: 'Important',
      winterBadge: 'Winter',
      addCustomTitle: 'Add custom item',
      addCustomPlaceholder: 'E.g. Pack charcoal or check awning storm straps...',
      markImportant: 'Important',
      addButton: 'Add',
      deleteCustom: 'Remove item',
      resetView: 'Reset checks (this view)',
      resetAll: 'Reset all checklists',
      confirmResetViewTitle: 'Reset checks in this view?',
      confirmResetViewBody: 'All checked items in the current view will be cleared. Your custom items remain saved.',
      confirmResetAllTitle: 'Reset all checklists?',
      confirmResetAllBody: 'All checked items across every combination will be cleared. Your custom items remain saved.',
      cancel: 'Cancel',
      confirm: 'Reset',
      emptyCustomHint: 'No custom items added for this specific combination yet.',
      categories: {
        pitchSetup: 'Pitch & Setup',
        seasonalSetup: 'Seasonal Setup',
        utilities: 'Power, Gas & Water',
        heatingWinter: 'Heating & Winter Safety',
        interiorGear: 'Interior & Gear',
        hitchSafety: 'Hitch & Road Safety',
        custom: 'Custom Items',
      },
    },
    slalom: {
      title: 'Camping Slalom',
      subtitle: 'Weave cleanly between parked motorhomes and caravans without scratching the paint.',
      selectVehicle: 'Choose rig',
      motorhomeTitle: 'Motorhome',
      motorhomeDesc: 'Agile with responsive steering',
      caravanTitle: 'Caravan',
      caravanDesc: 'Longer rig with articulated trailer physics',
      score: 'Passed',
      best: 'Best',
      speed: 'Speed',
      startGame: 'Start run',
      playAgain: 'Play again',
      pause: 'Pause',
      resume: 'Resume',
      pausedTitle: 'Paused',
      gameOverTitle: 'Ouch! Campsite fender bender',
      newRecord: 'New record!',
      passedRigs: 'rigs passed',
      soundOn: 'Sound on',
      soundOff: 'Sound off',
      controlsHint: 'Steer by dragging on the track, tapping buttons below, or using Arrow / A–D keys.',
      steerLeft: 'Left',
      steerRight: 'Right',
    },
    menu: {
      openMenu: 'Menu',
      account: 'Account & sync',
      donate: 'Donate',
      about: 'About CampingCheck',
      privacy: 'Privacy & Terms',
      installApp: 'Install app',
      installIOS: 'Add to Home Screen',
    },
    donate: {
      buttonLabel: 'Donate',
      bannerTitle: 'Enjoying CampingCheck?',
      bannerBody: 'The app is completely free of ads and tracking. Buy the developer a camp coffee!',
      bannerCta: 'Support with a donation',
      dismiss: 'Dismiss',
    },
    about: {
      title: 'About CampingCheck',
      versionLabel: 'Version 1.0',
      description:
        'CampingCheck is built for smart departure & arrival checks to and from campsites, stopovers & overnight pitches — for caravans and motorhomes year-round, plus Camping Slalom.',
      developedBy: 'Developed by Crazy Camper 2026.',
      supportText: 'Want to support ongoing development and hosting at campingcheck.crazycamper.org?',
      privacyLink: 'Read Privacy Policy & Terms of Use',
      close: 'Close',
    },
    privacy: {
      title: 'Privacy Policy & Terms of Use',
      updated: 'Updated 2026 · campingcheck.crazycamper.org',
      backToApp: 'Back to CampingCheck',
      close: 'Close',
      intro:
        'Your privacy matters. CampingCheck is 100% free and ad-free, with zero third-party tracking and zero data brokerage.',
      sections: [
        {
          heading: '1. Guest Mode & Local Storage',
          body: 'When you use CampingCheck as a guest, all checked items, custom items, language preference, theme, vehicle settings, and slalom high score are stored strictly locally in your browser localStorage. No data is transmitted to any server in guest mode.',
        },
        {
          heading: '2. Optional Google Sign-In & Cloud Sync',
          body: 'If you choose to sign in with Google, Firebase Authentication and Cloud Firestore are used solely to identify your account and sync your preferences, checklists, and high score across your devices. Each signed-in user can only read and modify their own data.',
        },
        {
          heading: '3. Local Game Audio in Camping Slalom',
          body: 'All sound effects in Camping Slalom are synthesized locally in your browser using the Web Audio API. No audio files are streamed and no microphone is accessed.',
        },
        {
          heading: '4. Voluntary Donations (Card / Apple Pay / Google Pay)',
          body: 'If you choose to buy us a camp coffee or leave a voluntary tip, an external checkout page (such as Stripe with Card, Apple Pay, and Google Pay) opens in a new tab. CampingCheck never handles or stores credit card or payment information.',
        },
        {
          heading: '5. No Ads or Tracking',
          body: 'There are no ad networks, analytics scripts, or marketing cookies in CampingCheck. You can clear local browser storage at any time or sign out of your Google account.',
        },
        {
          heading: '6. Terms of Use & Other Crazy Camper Apps',
          body: 'CampingCheck is provided free of charge "as is" as a helpful arrival and departure checklist aid. Drivers and vehicle owners always remain responsible for road safety, gas/electrical checks, and local rules. Links to other Crazy Camper apps (crazycamper.org) open in a new tab and are governed by each app’s own policies.',
        },
      ],
    },
    pwa: {
      offlineBanner: 'Offline mode — using locally cached data.',
      installModalTitle: 'Install CampingCheck',
      installModalSubtitle: 'Add the app to your home screen to use checklists and Camping Slalom offline.',
      offlineNote: 'Once installed, the app opens full-screen and works without an internet connection.',
      iosTitle: 'iPhone & iPad (Safari)',
      iosStep1: '1. Tap the Share button (square with arrow pointing up) in Safari’s toolbar.',
      iosStep2: '2. Scroll down, tap "Add to Home Screen", then tap "Add".',
      androidTitle: 'Android (Chrome)',
      androidStep1: '1. Tap the menu icon (three dots) in the top-right corner of Chrome.',
      androidStep2: '2. Tap "Install app" or "Add to Home screen".',
      desktopTitle: 'Desktop (Chrome / Edge)',
      desktopStep1: 'Click the install icon on the right side of the address bar, or open the browser menu and select "Install CampingCheck".',
      close: 'Close',
    },
    companion: {
      name: 'Campsite Swe',
      shortDesc: 'Campsites & stopovers in Sweden & Europe',
      description: 'Find thousands of stopovers & campsites across Sweden and Europe — with an interactive map, ratings, facilities, and booking links.',
      openButton: 'Open Campsite Swe',
    },
    ecosystem: {
      title: 'Crazy Camper – More Apps & Games',
      subtitle: 'Smart tools and camping games crafted for motorhomes, caravans, and Nordic outdoor trips.',
      activeLabel: '✓ You are here',
      openApp: 'Open',
      apps: [
        {
          id: 'campsiteSwe',
          name: 'Campsite Swe',
          url: 'https://app.crazycamper.org',
          description: 'Find thousands of Swedish stopovers, campsites & dump stations.',
        },
        {
          id: 'resedagbok',
          name: 'Travel Journal & Map',
          url: 'https://resedagbok.crazycamper.org',
          description: 'Log your camping trips, GPS stops, distance & memories on your own travel map.',
        },
        {
          id: 'batteri',
          name: 'Off-Grid & Battery Calculator',
          url: 'https://batteri.crazycamper.org',
          description: 'Calculate how many days your battery, solar panels & gas last without hookup.',
        },
        {
          id: 'koket',
          name: 'The Camp Kitchen',
          url: 'https://koket.crazycamper.org',
          description: 'Smart recipes for open fire, grill, Omnia oven & gas stove on the road.',
        },
        {
          id: 'lastvikt',
          name: 'Payload & Weight Check',
          url: 'https://lastvikt.crazycamper.org',
          description: 'Calculate exact payload in your motorhome, campervan, or caravan.',
        },
        {
          id: 'helgtips',
          name: 'Where to go this weekend?',
          url: 'https://slumpa.crazycamper.org',
          description: 'Spin for the weekend’s perfect camping spot with live weather.',
        },
        {
          id: 'campingCheck',
          name: 'CampingCheck',
          url: 'https://campingcheck.crazycamper.org',
          description: 'Smart departure & arrival checks for campsites/stopovers plus Camping Slalom.',
          active: true,
        },
        {
          id: 'quiz',
          name: 'Great Camping & Motorhome Quiz',
          url: 'https://quiz.crazycamper.org',
          description: '550+ questions in 7 languages & monthly competition.',
        },
        {
          id: 'campingchefen',
          name: 'Crazy Camper: Campingchefen',
          url: 'https://campingchefen.crazycamper.org',
          description: 'Build and run Swedish campsites in a cozy tycoon game.',
        },
        {
          id: 'packnsurvive',
          name: 'Pack & Survive',
          url: 'https://packnsurvive.crazycamper.org',
          description: 'Fit your gear into the motorhome and conquer road-trip adventures.',
        },
      ],
    },
    coffee: {
      footerButton: 'Buy a camp coffee',
      modalTitle: 'Buy a camp coffee',
      modalBody:
        'This tool is 100% free and ad-free. If the app helped you on your trip, feel free to buy us a cup of coffee so we can build even more smart camping apps!',
      ctaButton: 'Give a voluntary tip (Card / Apple Pay / Google Pay)',
      close: 'Close',
    },
    footer: {
      copyright: '© 2026 Crazy Camper · CampingCheck',
      campsiteSwe: 'Campsite Swe',
    },
  },

  es: {
    appName: 'CampingCheck',
    brandTitle: 'Crazy Camper: CampingCheck',
    headerSubtitle: 'Controles inteligentes de salida y llegada para camping, área AC y pernocta',
    tagline: 'Controles inteligentes de salida y llegada para camping, área AC y pernocta',
    heroTitle: 'No vuelvas a olvidar patas, gas ni vaciado de agua.',
    heroSubtitle:
      'Controles inteligentes de salida y llegada hacia y desde campings, áreas de autocaravanas y zonas de pernocta — para verano e invierno, más Camping Slalom en 7 idiomas.',
    continueAsGuest: 'Continuar como invitado',
    signInWithGoogle: 'Iniciar sesión con Google',
    guestHint: 'Todo se guarda localmente en tu navegador sin cuenta.',
    syncHint: 'El inicio con Google opcional sincroniza lista, puntos propios y récord entre dispositivos.',
    authError: 'Inicio de sesión cancelado o fallido. Inténtalo de nuevo o sigue como invitado.',
    signedInAs: 'Conectado como',
    guestModeLabel: 'Modo invitado (local)',
    signOut: 'Cerrar sesión',
    syncActive: 'Sincronización activa',
    tabs: {
      checklist: 'Lista',
      slalom: 'Minijuego: Camping Slalom',
      moreApps: 'Más apps Crazy Camper',
    },
    theme: {
      day: 'Día',
      night: 'Noche',
      summer: 'Verano',
      winter: 'Invierno',
      switchTheme: 'Cambiar modo claro/oscuro',
    },
    filters: {
      title: 'Configuración de acampada',
      collapse: 'Ocultar filtros',
      expand: 'Mostrar filtros',
      vehicle: 'Vehículo',
      caravan: 'Caravana',
      motorhome: 'Autocaravana',
      campType: 'Tipo de estancia',
      overnight: '1 noche',
      overnightSub: 'Área AC',
      extended: 'Larga estancia',
      extendedSub: 'Semanas',
      seasonal: 'Temporada',
      seasonalSub: 'Parcela fija',
      season: 'Estación',
      summer: 'Verano',
      winter: 'Invierno',
      seasonalMode: 'Modo temporada',
      visitMode: 'Visita / Dejar instalada',
      startEndMode: 'Inicio / Fin temporada',
      phase: 'Fase',
      arrival: 'Llegada',
      departure: 'Salida',
      phaseVisitArrival: 'Llegada (visita)',
      phaseVisitDeparture: 'Dejar instalada',
      phaseSeasonStart: 'Inicio de temporada',
      phaseSeasonEnd: 'Fin de temporada',
    },
    checklist: {
      progressLabel: 'Completado',
      doneCount: 'listos',
      allDoneTitle: '¡Buen trabajo! Todo está revisado.',
      allDoneSubtitle: 'Has completado esta fase — disfruta del camping o buen viaje.',
      importantBadge: 'Importante',
      winterBadge: 'Invierno',
      addCustomTitle: 'Añadir punto propio',
      addCustomPlaceholder: 'Ej. Llevar carbón o revisar cinchas del toldo...',
      markImportant: 'Importante',
      addButton: 'Añadir',
      deleteCustom: 'Eliminar punto',
      resetView: 'Reiniciar marcas (esta vista)',
      resetAll: 'Reiniciar todas las listas',
      confirmResetViewTitle: '¿Reiniciar marcas de esta vista?',
      confirmResetViewBody: 'Se desmarcarán todos los puntos de la vista actual. Tus puntos propios se conservan.',
      confirmResetAllTitle: '¿Reiniciar todas las listas?',
      confirmResetAllBody: 'Se desmarcarán todos los puntos en todas las vistas. Tus puntos propios se conservan.',
      cancel: 'Cancelar',
      confirm: 'Reiniciar',
      emptyCustomHint: 'Aún no has añadido puntos propios para esta combinación.',
      categories: {
        pitchSetup: 'Parcela y Montaje',
        seasonalSetup: 'Montaje de Temporada',
        utilities: 'Electricidad, Gas y Agua',
        heatingWinter: 'Calefacción y Seguridad Invernal',
        interiorGear: 'Interior y Equipamiento',
        hitchSafety: 'Enganche y Seguridad Vial',
        custom: 'Puntos propios',
      },
    },
    slalom: {
      title: 'Camping Slalom',
      subtitle: 'Esquiva autocaravanas y caravanas aparcadas sin rozar la carrocería.',
      selectVehicle: 'Elige vehículo',
      motorhomeTitle: 'Autocaravana',
      motorhomeDesc: 'Ágil con dirección directa',
      caravanTitle: 'Caravana',
      caravanDesc: 'Conjunto largo con física articulada',
      score: 'Superados',
      best: 'Récord',
      speed: 'Velocidad',
      startGame: 'Empezar',
      playAgain: 'Jugar otra vez',
      pause: 'Pausa',
      resume: 'Continuar',
      pausedTitle: 'En pausa',
      gameOverTitle: '¡Uy! Golpe en el camping',
      newRecord: '¡Nuevo récord!',
      passedRigs: 'vehículos superados',
      soundOn: 'Sonido sí',
      soundOff: 'Sonido no',
      controlsHint: 'Conduce arrastrando en pista, con los botones o con Flechas / A–D.',
      steerLeft: 'Izquierda',
      steerRight: 'Derecha',
    },
    menu: {
      openMenu: 'Menú',
      account: 'Cuenta y sync',
      donate: 'Donar',
      about: 'Acerca de CampingCheck',
      privacy: 'Privacidad y condiciones',
      installApp: 'Instalar app',
      installIOS: 'Añadir a inicio',
    },
    donate: {
      buttonLabel: 'Donar',
      bannerTitle: '¿Te gusta CampingCheck?',
      bannerBody: 'Sin anuncios ni rastreo. ¡Invita al desarrollador a un café de camping!',
      bannerCta: 'Apoyar con una donación',
      dismiss: 'Cerrar',
    },
    about: {
      title: 'Acerca de CampingCheck',
      versionLabel: 'Versión 1.0',
      description:
        'CampingCheck está pensado para controles inteligentes de salida y llegada hacia y desde campings, áreas de autocaravanas y zonas de pernocta — todo el año, más Camping Slalom.',
      developedBy: 'Desarrollado por Crazy Camper 2026.',
      supportText: '¿Quieres apoyar el desarrollo continuo y el alojamiento en campingcheck.crazycamper.org?',
      privacyLink: 'Leer privacidad y condiciones de uso',
      close: 'Cerrar',
    },
    privacy: {
      title: 'Privacidad y condiciones de uso',
      updated: 'Actualizado 2026 · campingcheck.crazycamper.org',
      backToApp: 'Volver a CampingCheck',
      close: 'Cerrar',
      intro:
        'Tu privacidad es prioritaria. CampingCheck es 100 % gratuita y sin anuncios, no usa rastreadores de terceros y no vende datos personales.',
      sections: [
        {
          heading: '1. Modo invitado y almacenamiento local',
          body: 'En modo invitado, todos tus elementos marcados, puntos propios, idioma, tema, vehículo y récord de slalom se guardan solo en el localStorage de tu navegador. No se envía ningún dato a servidores externos.',
        },
        {
          heading: '2. Inicio de sesión opcional con Google',
          body: 'Si decides iniciar sesión con Google, Firebase Authentication y Cloud Firestore se utilizan únicamente para autenticar tu cuenta y sincronizar tus listas y récord entre tus dispositivos.',
        },
        {
          heading: '3. Audio local en Camping Slalom',
          body: 'Todos los efectos de sonido se generan localmente en tu navegador mediante Web Audio API sin descargar archivos ni usar micrófono.',
        },
        {
          heading: '4. Donaciones voluntarias (Tarjeta / Apple Pay / Google Pay)',
          body: 'Si decides invitarnos a un café de camping o hacer una aportación voluntaria, se abre una página externa de pago (como Stripe con tarjeta, Apple Pay y Google Pay) en una nueva pestaña. CampingCheck nunca procesa ni almacena datos bancarios ni de tarjetas.',
        },
        {
          heading: '5. Sin anuncios ni seguimiento',
          body: 'No utilizamos redes publicitarias, cookies de marketing ni scripts de analítica. Puedes borrar los datos locales desde tu navegador en cualquier momento.',
        },
        {
          heading: '6. Condiciones de uso y enlaces a otras apps Crazy Camper',
          body: 'CampingCheck se ofrece gratuitamente tal cual como ayuda práctica para tus controles de llegada y salida. El conductor y propietario es siempre responsable de la seguridad vial, revisiones de gas y electricidad y normativas locales. Los enlaces a otras apps de Crazy Camper (crazycamper.org) se abren en una nueva pestaña bajo sus propias políticas.',
        },
      ],
    },
    pwa: {
      offlineBanner: 'Modo sin conexión — usando datos guardados localmente.',
      installModalTitle: 'Instalar CampingCheck',
      installModalSubtitle: 'Añade la app a tu pantalla de inicio para usar listas y Camping Slalom sin internet.',
      offlineNote: 'Una vez instalada, se abre a pantalla completa y funciona sin conexión.',
      iosTitle: 'iPhone y iPad (Safari)',
      iosStep1: '1. Pulsa el botón Compartir (cuadrado con flecha hacia arriba) en Safari.',
      iosStep2: '2. Baja, pulsa "Añadir a pantalla de inicio" y confirma en "Añadir".',
      androidTitle: 'Android (Chrome)',
      androidStep1: '1. Pulsa el icono de menú (tres puntos) arriba a la derecha en Chrome.',
      androidStep2: '2. Selecciona "Instalar aplicación" o "Añadir a pantalla de inicio".',
      desktopTitle: 'Ordenador (Chrome / Edge)',
      desktopStep1: 'Haz clic en el icono de instalar a la derecha de la barra de direcciones o abre el menú y elige "Instalar CampingCheck".',
      close: 'Cerrar',
    },
    companion: {
      name: 'Campsite Swe',
      shortDesc: 'Campings y áreas AC en Suecia y Europa',
      description: 'Encuentra miles de áreas y campings en Suecia y Europa — con mapa interactivo, valoraciones, servicios y enlaces de reserva.',
      openButton: 'Abrir Campsite Swe',
    },
    ecosystem: {
      title: 'Crazy Camper – Más apps y juegos',
      subtitle: 'Herramientas prácticas y juegos de camping pensados para autocaravanas y caravanas.',
      activeLabel: '✓ Estás aquí',
      openApp: 'Abrir',
      apps: [
        {
          id: 'campsiteSwe',
          name: 'Campsite Swe',
          url: 'https://app.crazycamper.org',
          description: 'Encuentra miles de áreas suecas, campings y estaciones de vaciado.',
        },
        {
          id: 'resedagbok',
          name: 'Diario de viaje y mapa',
          url: 'https://resedagbok.crazycamper.org',
          description: 'Registra tus viajes en camping, paradas GPS, kilómetros y recuerdos en tu propio mapa.',
        },
        {
          id: 'batteri',
          name: 'Calculadora de acampada libre y batería',
          url: 'https://batteri.crazycamper.org',
          description: 'Calcula cuántos días duran batería, placas solares y gas sin conexión eléctrica.',
        },
        {
          id: 'koket',
          name: 'Cocina de camping',
          url: 'https://koket.crazycamper.org',
          description: 'Recetas prácticas para fuego abierto, parrilla, Omnia y cocina de gas en ruta.',
        },
        {
          id: 'lastvikt',
          name: 'Control de carga y peso total',
          url: 'https://lastvikt.crazycamper.org',
          description: 'Calcula el peso exacto de carga en autocaravana, furgoneta camper y caravana.',
        },
        {
          id: 'helgtips',
          name: '¿Adónde vamos este finde?',
          url: 'https://slumpa.crazycamper.org',
          description: 'Gira la ruleta para el destino perfecto del fin de semana con clima en vivo.',
        },
        {
          id: 'campingCheck',
          name: 'CampingCheck',
          url: 'https://campingcheck.crazycamper.org',
          description: 'Controles inteligentes de salida y llegada en camping/área AC más Camping Slalom.',
          active: true,
        },
        {
          id: 'quiz',
          name: 'Gran Quiz de Camping y Autocaravana',
          url: 'https://quiz.crazycamper.org',
          description: '550+ preguntas en 7 idiomas y torneo mensual.',
        },
        {
          id: 'campingchefen',
          name: 'Crazy Camper: Campingchefen',
          url: 'https://campingchefen.crazycamper.org',
          description: 'Construye y gestiona campings suecos en un acogedor juego tycoon.',
        },
        {
          id: 'packnsurvive',
          name: 'Packa & Överlev',
          url: 'https://packnsurvive.crazycamper.org',
          description: 'Encaja el equipaje en la autocaravana y supera aventuras en carretera.',
        },
      ],
    },
    coffee: {
      footerButton: 'Invita a un café de camping',
      modalTitle: 'Invita a un café de camping',
      modalBody:
        'Esta herramienta es 100 % gratuita y sin anuncios. Si la app te ayudó en tu viaje, puedes invitarnos a una taza de café para que podamos crear aún más apps prácticas de camping.',
      ctaButton: 'Hacer una aportación libre (Tarjeta / Apple Pay / Google Pay)',
      close: 'Cerrar',
    },
    footer: {
      copyright: '© 2026 Crazy Camper · CampingCheck',
      campsiteSwe: 'Campsite Swe',
    },
  },

  fr: {
    appName: 'CampingCheck',
    brandTitle: 'Crazy Camper: CampingCheck',
    headerSubtitle: 'Contrôles malins de départ et d’arrivée pour camping, aire & étape de nuit',
    tagline: 'Contrôles malins de départ et d’arrivée pour camping, aire & étape de nuit',
    heroTitle: 'N’oubliez plus béquilles, gaz ou vidange d’eau.',
    heroSubtitle:
      'Contrôles malins de départ et d’arrivée vers et depuis campings, aires et étapes de nuit — pour caravane et camping-car été comme hiver, plus Camping Slalom en 7 langues.',
    continueAsGuest: 'Continuer en invité',
    signInWithGoogle: 'Se connecter avec Google',
    guestHint: 'Tout est enregistré localement dans votre navigateur, sans compte.',
    syncHint: 'La connexion Google optionnelle synchronise checklist, points perso et record.',
    authError: 'Connexion annulée ou échouée. Réessayez ou continuez en invité.',
    signedInAs: 'Connecté en tant que',
    guestModeLabel: 'Mode invité (local)',
    signOut: 'Déconnexion',
    syncActive: 'Sync cloud active',
    tabs: {
      checklist: 'Checklist',
      slalom: 'Mini-jeu : Camping Slalom',
      moreApps: 'Plus d’apps Crazy Camper',
    },
    theme: {
      day: 'Jour',
      night: 'Nuit',
      summer: 'Été',
      winter: 'Hiver',
      switchTheme: 'Basculer thème clair/sombre',
    },
    filters: {
      title: 'Réglages de camping',
      collapse: 'Masquer filtres',
      expand: 'Afficher filtres',
      vehicle: 'Véhicule',
      caravan: 'Caravane',
      motorhome: 'Camping-car',
      campType: 'Type de séjour',
      overnight: 'Étape',
      overnightSub: 'Aire 1 nuit',
      extended: 'Long séjour',
      extendedSub: 'Semaines',
      seasonal: 'Saisonnier',
      seasonalSub: 'Emplacement fixe',
      season: 'Saison',
      summer: 'Été',
      winter: 'Hiver',
      seasonalMode: 'Mode saisonnier',
      visitMode: 'Visite / Laisser sur place',
      startEndMode: 'Début / Fin de saison',
      phase: 'Phase',
      arrival: 'Arrivée',
      departure: 'Départ',
      phaseVisitArrival: 'Arrivée (visite)',
      phaseVisitDeparture: 'Laisser sur place',
      phaseSeasonStart: 'Début de saison',
      phaseSeasonEnd: 'Fin de saison',
    },
    checklist: {
      progressLabel: 'Terminé',
      doneCount: 'faits',
      allDoneTitle: 'Bravo ! Tout est vérifié.',
      allDoneSubtitle: 'Cette étape est complète — profitez du séjour ou bonne route !',
      importantBadge: 'Important',
      winterBadge: 'Hiver',
      addCustomTitle: 'Ajouter un point perso',
      addCustomPlaceholder: 'Ex. Prendre du charbon ou vérifier les sangles...',
      markImportant: 'Important',
      addButton: 'Ajouter',
      deleteCustom: 'Supprimer',
      resetView: 'Réinitialiser (cette vue)',
      resetAll: 'Réinitialiser toutes les listes',
      confirmResetViewTitle: 'Réinitialiser les cases de cette vue ?',
      confirmResetViewBody: 'Toutes les cases cochées de la vue actuelle seront décochées. Vos points perso sont conservés.',
      confirmResetAllTitle: 'Réinitialiser toutes les checklists ?',
      confirmResetAllBody: 'Toutes les cases cochées de l’application seront décochées. Vos points perso sont conservés.',
      cancel: 'Annuler',
      confirm: 'Réinitialiser',
      emptyCustomHint: 'Aucun point personnel ajouté pour cette combinaison.',
      categories: {
        pitchSetup: 'Emplacement & Installation',
        seasonalSetup: 'Installation Saisonnière',
        utilities: 'Électricité, Gaz & Eau',
        heatingWinter: 'Chauffage & Sécurité Hiver',
        interiorGear: 'Intérieur & Équipement',
        hitchSafety: 'Attelage & Sécurité Routière',
        custom: 'Points personnels',
      },
    },
    slalom: {
      title: 'Camping Slalom',
      subtitle: 'Slalomez entre les camping-cars et caravanes garés sans accrochage.',
      selectVehicle: 'Choisir un véhicule',
      motorhomeTitle: 'Camping-car',
      motorhomeDesc: 'Maniable et direction directe',
      caravanTitle: 'Caravane',
      caravanDesc: 'Attelage long à physique articulée',
      score: 'Passés',
      best: 'Record',
      speed: 'Vitesse',
      startGame: 'Lancer la partie',
      playAgain: 'Rejouer',
      pause: 'Pause',
      resume: 'Reprendre',
      pausedTitle: 'En pause',
      gameOverTitle: 'Aïe ! Accrochage au camping',
      newRecord: 'Nouveau record !',
      passedRigs: 'véhicules évités',
      soundOn: 'Son activé',
      soundOff: 'Son coupé',
      controlsHint: 'Dirigez en glissant sur la piste, via les boutons ou les flèches / A–D.',
      steerLeft: 'Gauche',
      steerRight: 'Droite',
    },
    menu: {
      openMenu: 'Menu',
      account: 'Compte & sync',
      donate: 'Faire un don',
      about: 'À propos',
      privacy: 'Confidentialité & conditions',
      installApp: 'Installer l’app',
      installIOS: 'Sur l’écran d’accueil',
    },
    donate: {
      buttonLabel: 'Faire un don',
      bannerTitle: 'Vous aimez CampingCheck ?',
      bannerBody: 'Sans publicité ni traçage. Offrez un café de camping au développeur !',
      bannerCta: 'Soutenir par un don',
      dismiss: 'Fermer',
    },
    about: {
      title: 'À propos de CampingCheck',
      versionLabel: 'Version 1.0',
      description:
        'CampingCheck est conçu pour des contrôles malins de départ et d’arrivée vers et depuis campings, aires et étapes de nuit — toute l’année, plus Camping Slalom.',
      developedBy: 'Développé par Crazy Camper 2026.',
      supportText: 'Envie de soutenir le développement continu sur campingcheck.crazycamper.org ?',
      privacyLink: 'Lire la confidentialité et les conditions',
      close: 'Fermer',
    },
    privacy: {
      title: 'Confidentialité & conditions d’utilisation',
      updated: 'Mis à jour 2026 · campingcheck.crazycamper.org',
      backToApp: 'Retour à CampingCheck',
      close: 'Fermer',
      intro:
        'Votre vie privée compte. CampingCheck est 100 % gratuite et sans publicité, sans traceur tiers et ne revend aucune donnée.',
      sections: [
        {
          heading: '1. Mode invité et stockage local',
          body: 'En mode invité, vos cases cochées, points personnels, langue, thème, véhicule et record de slalom sont stockés uniquement dans le localStorage de votre navigateur. Aucune donnée n’est envoyée à un serveur.',
        },
        {
          heading: '2. Connexion Google optionnelle',
          body: 'Si vous choisissez de vous connecter avec Google, Firebase Authentication et Cloud Firestore servent uniquement à authentifier votre compte et synchroniser vos propres données entre vos appareils.',
        },
        {
          heading: '3. Audio local dans Camping Slalom',
          body: 'Tous les effets sonores sont synthétisés localement dans le navigateur via Web Audio API sans streaming ni accès microphone.',
        },
        {
          heading: '4. Dons volontaires (Carte / Apple Pay / Google Pay)',
          body: 'Si vous choisissez d’offrir un café de camping ou de faire un don volontaire, une page de paiement externe (ex. Stripe avec carte, Apple Pay et Google Pay) s’ouvre dans un nouvel onglet. CampingCheck ne traite ni ne stocke aucune donnée bancaire.',
        },
        {
          heading: '5. Aucune publicité ni traçage',
          body: 'L’application n’intègre aucun réseau publicitaire ni outil d’analyse comportementale. Vous pouvez effacer vos données locales à tout moment.',
        },
        {
          heading: '6. Conditions d’utilisation & autres apps Crazy Camper',
          body: 'CampingCheck est fournie gratuitement en l’état comme aide-mémoire pratique. Le conducteur et le propriétaire restent seuls responsables de la sécurité routière, des vérifications gaz/électricité et de la réglementation locale. Les liens vers les autres apps Crazy Camper (crazycamper.org) s’ouvrent dans un nouvel onglet selon leurs propres conditions.',
        },
      ],
    },
    pwa: {
      offlineBanner: 'Mode hors ligne — données locales utilisées.',
      installModalTitle: 'Installer CampingCheck',
      installModalSubtitle: 'Ajoutez l’app sur votre écran d’accueil pour utiliser checklists et Slalom hors ligne.',
      offlineNote: 'Une fois installée, l’app s’ouvre en plein écran et fonctionne sans internet.',
      iosTitle: 'iPhone & iPad (Safari)',
      iosStep1: '1. Touchez le bouton Partager (carré avec flèche vers le haut) dans Safari.',
      iosStep2: '2. Faites défiler, choisissez « Sur l’écran d’accueil » puis « Ajouter ».',
      androidTitle: 'Android (Chrome)',
      androidStep1: '1. Touchez le menu (trois points) en haut à droite dans Chrome.',
      androidStep2: '2. Choisissez « Installer l’application » ou « Ajouter à l’écran d’accueil ».',
      desktopTitle: 'Ordinateur (Chrome / Edge)',
      desktopStep1: 'Cliquez sur l’icône d’installation à droite de la barre d’adresse ou choisissez « Installer CampingCheck » dans le menu.',
      close: 'Fermer',
    },
    companion: {
      name: 'Campsite Swe',
      shortDesc: 'Campings & aires en Suède et en Europe',
      description: 'Trouvez des milliers d’aires et de campings en Suède et en Europe — avec carte interactive, avis, équipements et liens de réservation.',
      openButton: 'Ouvrir Campsite Swe',
    },
    ecosystem: {
      title: 'Crazy Camper – Plus d’apps et de jeux',
      subtitle: 'Des outils malins et jeux de camping conçus pour les voyages en camping-car et caravane.',
      activeLabel: '✓ Vous êtes ici',
      openApp: 'Ouvrir',
      apps: [
        {
          id: 'campsiteSwe',
          name: 'Campsite Swe',
          url: 'https://app.crazycamper.org',
          description: 'Trouvez des milliers d’aires suédoises, campings & stations de vidange.',
        },
        {
          id: 'resedagbok',
          name: 'Carnet de voyage & Carte',
          url: 'https://resedagbok.crazycamper.org',
          description: 'Notez vos voyages, étapes GPS, kilomètres & souvenirs sur votre propre carte.',
        },
        {
          id: 'batteri',
          name: 'Calculateur bivouac & batterie',
          url: 'https://batteri.crazycamper.org',
          description: 'Calculez combien de jours batterie, panneaux solaires & gaz tiennent sans borne.',
        },
        {
          id: 'koket',
          name: 'Cuisine de camping',
          url: 'https://koket.crazycamper.org',
          description: 'Recettes malines au feu de bois, barbecue, four Omnia & réchaud à gaz.',
        },
        {
          id: 'lastvikt',
          name: 'Contrôle charge utile & PTAC',
          url: 'https://lastvikt.crazycamper.org',
          description: 'Calculez la charge utile exacte de votre camping-car, fourgon ou caravane.',
        },
        {
          id: 'helgtips',
          name: 'Où partir ce week-end ?',
          url: 'https://slumpa.crazycamper.org',
          description: 'Tirez au sort votre escapade idéale du week-end avec météo en direct.',
        },
        {
          id: 'campingCheck',
          name: 'CampingCheck',
          url: 'https://campingcheck.crazycamper.org',
          description: 'Contrôles malins de départ et d’arrivée en camping/aire plus Camping Slalom.',
          active: true,
        },
        {
          id: 'quiz',
          name: 'Grand Quiz Camping & Camping-car',
          url: 'https://quiz.crazycamper.org',
          description: '550+ questions en 7 langues & concours mensuel.',
        },
        {
          id: 'campingchefen',
          name: 'Crazy Camper: Campingchefen',
          url: 'https://campingchefen.crazycamper.org',
          description: 'Construisez et gérez des campings suédois dans un jeu tycoon chaleureux.',
        },
        {
          id: 'packnsurvive',
          name: 'Packa & Överlev',
          url: 'https://packnsurvive.crazycamper.org',
          description: 'Assemblez votre chargement dans le camping-car et relevez des aventures sur la route.',
        },
      ],
    },
    coffee: {
      footerButton: 'Offrir un café de camping',
      modalTitle: 'Offrir un café de camping',
      modalBody:
        'Cet outil est 100 % gratuit et sans publicité. Si l’application vous a aidé sur la route, n’hésitez pas à nous offrir un café afin que nous puissions créer encore plus d’apps malines de camping !',
      ctaButton: 'Faire un don libre (Carte / Apple Pay / Google Pay)',
      close: 'Fermer',
    },
    footer: {
      copyright: '© 2026 Crazy Camper · CampingCheck',
      campsiteSwe: 'Campsite Swe',
    },
  },

  nl: {
    appName: 'CampingCheck',
    brandTitle: 'Crazy Camper: CampingCheck',
    headerSubtitle: 'Slimme vertrek- & aankomstcontroles van en naar camping, camperplaats & overnachtingsplek',
    tagline: 'Slimme vertrek- & aankomstcontroles van en naar camping, camperplaats & overnachtingsplek',
    heroTitle: 'Vergeet nooit meer steunpoten, gas of wateraftap.',
    heroSubtitle:
      'Slimme vertrek- & aankomstcontroles van en naar camping, camperplaats & overnachtingsplek — voor caravan en camper in zomer & winter, plus Camping Slalom in 7 talen.',
    continueAsGuest: 'Doorgaan als gast',
    signInWithGoogle: 'Inloggen met Google',
    guestHint: 'Alles wordt lokaal in je browser opgeslagen zonder account.',
    syncHint: 'Optionele Google-login synchroniseert checklist, eigen punten & record op al je apparaten.',
    authError: 'Inloggen geannuleerd of mislukt. Probeer opnieuw of ga verder als gast.',
    signedInAs: 'Ingelogd als',
    guestModeLabel: 'Gastmodus (lokaal)',
    signOut: 'Uitloggen',
    syncActive: 'Cloudsync actief',
    tabs: {
      checklist: 'Checklist',
      slalom: 'Minispel: Camping Slalom',
      moreApps: 'Meer Crazy Camper-apps',
    },
    theme: {
      day: 'Dag',
      night: 'Nacht',
      summer: 'Zomer',
      winter: 'Winter',
      switchTheme: 'Wissel licht/donker thema',
    },
    filters: {
      title: 'Kampeerinstellingen',
      collapse: 'Verberg filters',
      expand: 'Toon filters',
      vehicle: 'Voertuig',
      caravan: 'Caravan',
      motorhome: 'Camper',
      campType: 'Type verblijf',
      overnight: 'Overnachting',
      overnightSub: 'Camperplaats',
      extended: 'Lang verblijf',
      extendedSub: 'Weken',
      seasonal: 'Seizoen',
      seasonalSub: 'Seizoensplaats',
      season: 'Seizoen',
      summer: 'Zomer',
      winter: 'Winter',
      seasonalMode: 'Seizoensmodus',
      visitMode: 'Bezoek / Achterlaten',
      startEndMode: 'Seizoensstart / Einde',
      phase: 'Fase',
      arrival: 'Aankomst',
      departure: 'Vertrek',
      phaseVisitArrival: 'Aankomst (bezoek)',
      phaseVisitDeparture: 'Veilig achterlaten',
      phaseSeasonStart: 'Seizoensstart',
      phaseSeasonEnd: 'Seizoenseinde',
    },
    checklist: {
      progressLabel: 'Voltooid',
      doneCount: 'klaar',
      allDoneTitle: 'Goed bezig! Alles is afgevinkt.',
      allDoneSubtitle: 'Deze fase is helemaal klaar — geniet van de camping of een veilige reis!',
      importantBadge: 'Belangrijk',
      winterBadge: 'Winter',
      addCustomTitle: 'Eigen punt toevoegen',
      addCustomPlaceholder: 'Bijv. Houtskool meenemen of stormbanden checken...',
      markImportant: 'Belangrijk',
      addButton: 'Toevoegen',
      deleteCustom: 'Verwijder punt',
      resetView: 'Vinkjes resetten (deze weergave)',
      resetAll: 'Alle checklists resetten',
      confirmResetViewTitle: 'Vinkjes in deze weergave resetten?',
      confirmResetViewBody: 'Alle vinkjes in de huidige lijst worden gewist. Je eigen punten blijven bewaard.',
      confirmResetAllTitle: 'Alle checklists resetten?',
      confirmResetAllBody: 'Alle vinkjes in alle combinaties worden gewist. Je eigen punten blijven bewaard.',
      cancel: 'Annuleren',
      confirm: 'Resetten',
      emptyCustomHint: 'Nog geen eigen punten toegevoegd voor deze combinatie.',
      categories: {
        pitchSetup: 'Plaats & Opbouwen',
        seasonalSetup: 'Seizoensopbouw',
        utilities: 'Stroom, Gas & Water',
        heatingWinter: 'Verwarming & Winterveiligheid',
        interiorGear: 'Interieur & Uitrusting',
        hitchSafety: 'Aankoppelen & Verkeersveiligheid',
        custom: 'Eigen punten',
      },
    },
    slalom: {
      title: 'Camping Slalom',
      subtitle: 'Stuur soepel tussen geparkeerde campers en caravans door zonder schade.',
      selectVehicle: 'Kies combinatie',
      motorhomeTitle: 'Camper',
      motorhomeDesc: 'Wendbaar met directe besturing',
      caravanTitle: 'Caravan',
      caravanDesc: 'Langere combinatie met aanhangerfysica',
      score: 'Gepasseerd',
      best: 'Record',
      speed: 'Snelheid',
      startGame: 'Start rit',
      playAgain: 'Nog eens spelen',
      pause: 'Pauze',
      resume: 'Hervatten',
      pausedTitle: 'Gepauzeerd',
      gameOverTitle: 'Au! Blikschade op de camping',
      newRecord: 'Nieuw record!',
      passedRigs: 'combinaties gepasseerd',
      soundOn: 'Geluid aan',
      soundOff: 'Geluid uit',
      controlsHint: 'Stuur door te slepen op de baan, met de knoppen of Pijltjes / A–D.',
      steerLeft: 'Links',
      steerRight: 'Rechts',
    },
    menu: {
      openMenu: 'Menu',
      account: 'Account & sync',
      donate: 'Doneren',
      about: 'Over CampingCheck',
      privacy: 'Privacy & voorwaarden',
      installApp: 'App installeren',
      installIOS: 'Zet op beginscherm',
    },
    donate: {
      buttonLabel: 'Doneren',
      bannerTitle: 'Blij met CampingCheck?',
      bannerBody: 'Volledig zonder advertenties en tracking. Trakteer de maker op een campingkoffie!',
      bannerCta: 'Steun met een donatie',
      dismiss: 'Sluiten',
    },
    about: {
      title: 'Over CampingCheck',
      versionLabel: 'Versie 1.0',
      description:
        'CampingCheck is gemaakt voor slimme vertrek- en aankomstcontroles van en naar camping, camperplaats & overnachtingsplek — voor caravan en camper het hele jaar door, plus Camping Slalom.',
      developedBy: 'Ontwikkeld door Crazy Camper 2026.',
      supportText: 'Wil je verdere ontwikkeling en hosting op campingcheck.crazycamper.org steunen?',
      privacyLink: 'Lees privacybeleid & voorwaarden',
      close: 'Sluiten',
    },
    privacy: {
      title: 'Privacybeleid & gebruiksvoorwaarden',
      updated: 'Bijgewerkt 2026 · campingcheck.crazycamper.org',
      backToApp: 'Terug naar CampingCheck',
      close: 'Sluiten',
      intro:
        'Jouw privacy staat voorop. CampingCheck is 100 % gratis en reclamevrij, bevat geen trackers van derden en verkoopt geen gegevens.',
      sections: [
        {
          heading: '1. Gastmodus en lokale opslag',
          body: 'In de gastmodus worden alle afgevinkte punten, eigen punten, taal, thema, voertuigkeuze en slalomrecord uitsluitend lokaal opgeslagen in de localStorage van je browser.',
        },
        {
          heading: '2. Optioneel inloggen met Google',
          body: 'Als je ervoor kiest om in te loggen met Google, worden Firebase Authentication en Cloud Firestore alleen gebruikt om je account te herkennen en je eigen gegevens tussen apparaten te synchroniseren.',
        },
        {
          heading: '3. Lokaal spelgeluid in Camping Slalom',
          body: 'Alle geluidseffecten worden lokaal in je browser gegenereerd via de Web Audio API, zonder audiobestanden te streamen of de microfoon te gebruiken.',
        },
        {
          heading: '4. Vrijwillige donaties (Kaart / Apple Pay / Google Pay)',
          body: 'Als je ons trakteert op een campingkoffie of een vrijwillige bijdrage geeft, opent een externe betaalpagina (bijv. Stripe met kaart, Apple Pay en Google Pay) in een nieuw tabblad. CampingCheck verwerkt of bewaart nooit betaal- of kaartgegevens.',
        },
        {
          heading: '5. Geen advertenties of tracking',
          body: 'De app bevat geen advertentienetwerken, marketingcookies of analysetrackers. Je kunt lokale gegevens op elk moment via je browser wissen.',
        },
        {
          heading: '6. Gebruiksvoorwaarden & andere Crazy Camper-apps',
          body: 'CampingCheck wordt gratis aangeboden als praktisch hulpmiddel bij aankomst en vertrek. Bestuurders en eigenaren blijven altijd zelf verantwoordelijk voor verkeersveiligheid, gas-/elektracontroles en lokale regels. Links naar andere Crazy Camper-apps (crazycamper.org) openen in een nieuw tabblad en vallen onder hun eigen voorwaarden.',
        },
      ],
    },
    pwa: {
      offlineBanner: 'Offline modus — lokaal opgeslagen gegevens worden gebruikt.',
      installModalTitle: 'CampingCheck installeren',
      installModalSubtitle: 'Zet de app op je beginscherm om checklists en Camping Slalom ook offline te gebruiken.',
      offlineNote: 'Na installatie opent de app op volledig scherm en werkt hij zonder internet.',
      iosTitle: 'iPhone & iPad (Safari)',
      iosStep1: '1. Tik onderin Safari op de Deel-knop (vierkant met pijl omhoog).',
      iosStep2: '2. Scroll omlaag, tik op "Zet op beginscherm" en daarna op "Voeg toe".',
      androidTitle: 'Android (Chrome)',
      androidStep1: '1. Tik rechtsboven in Chrome op het menu (drie puntjes).',
      androidStep2: '2. Kies "App installeren" of "Toevoegen aan startscherm".',
      desktopTitle: 'Computer (Chrome / Edge)',
      desktopStep1: 'Klik rechts in de adresbalk op het installatie-icoon of kies "CampingCheck installeren" in het browsermenu.',
      close: 'Sluiten',
    },
    companion: {
      name: 'Campsite Swe',
      shortDesc: 'Campings & camperplaatsen in Zweden & Europa',
      description: 'Vind duizenden camperplaatsen & campings in Zweden en Europa — met interactieve kaart, beoordelingen, voorzieningen en boekingslinks.',
      openButton: 'Open Campsite Swe',
    },
    ecosystem: {
      title: 'Crazy Camper – Meer apps & spellen',
      subtitle: 'Slimme tools en campingspellen gebouwd voor campers, caravans en Scandinavische reizen.',
      activeLabel: '✓ Je bent hier',
      openApp: 'Openen',
      apps: [
        {
          id: 'campsiteSwe',
          name: 'Campsite Swe',
          url: 'https://app.crazycamper.org',
          description: 'Vind duizenden Zweedse camperplaatsen, campings & loosstations.',
        },
        {
          id: 'resedagbok',
          name: 'Reisdagboek & Kaart',
          url: 'https://resedagbok.crazycamper.org',
          description: 'Log je kampeerreizen, GPS-stops, kilometers & herinneringen op je eigen reiskaart.',
        },
        {
          id: 'batteri',
          name: 'Vrijkampeer- & Accucalculator',
          url: 'https://batteri.crazycamper.org',
          description: 'Bereken hoeveel dagen accu, zonnepanelen & gas meegaan zonder walstroom.',
        },
        {
          id: 'koket',
          name: 'De Campingkeuken',
          url: 'https://koket.crazycamper.org',
          description: 'Slimme recepten voor open vuur, barbecue, Omnia-oven & gasfornuis onderweg.',
        },
        {
          id: 'lastvikt',
          name: 'Laadvermogen- & Gewichtscheck',
          url: 'https://lastvikt.crazycamper.org',
          description: 'Bereken het exacte laadvermogen van je camper, buscamper of caravan.',
        },
        {
          id: 'helgtips',
          name: 'Waar gaan we dit weekend heen?',
          url: 'https://slumpa.crazycamper.org',
          description: 'Draai aan het rad voor de perfecte weekendbestemming met live weer.',
        },
        {
          id: 'campingCheck',
          name: 'CampingCheck',
          url: 'https://campingcheck.crazycamper.org',
          description: 'Slimme vertrek- & aankomstcontroles voor camping/camperplaats plus Camping-slalom.',
          active: true,
        },
        {
          id: 'quiz',
          name: 'Grote Camping- & Camperquiz',
          url: 'https://quiz.crazycamper.org',
          description: '550+ vragen in 7 talen & maandwedstrijd.',
        },
        {
          id: 'campingchefen',
          name: 'Crazy Camper: Campingchefen',
          url: 'https://campingchefen.crazycamper.org',
          description: 'Bouw en beheer Zweedse campings in een gezellige tycoon-game.',
        },
        {
          id: 'packnsurvive',
          name: 'Packa & Överlev',
          url: 'https://packnsurvive.crazycamper.org',
          description: 'Puzzel je bagage in de camper en doorsta roadtrip-avonturen.',
        },
      ],
    },
    coffee: {
      footerButton: 'Trakteer op een campingkoffie',
      modalTitle: 'Trakteer op een campingkoffie',
      modalBody:
        'Deze tool is 100 % gratis en reclamevrij. Heeft de app je op reis geholpen? Trakteer ons gerust op een kop koffie zodat we nog meer slimme kampeerapps kunnen bouwen!',
      ctaButton: 'Geef een vrijwillige bijdrage (Kaart / Apple Pay / Google Pay)',
      close: 'Sluiten',
    },
    footer: {
      copyright: '© 2026 Crazy Camper · CampingCheck',
      campsiteSwe: 'Campsite Swe',
    },
  },

  it: {
    appName: 'CampingCheck',
    brandTitle: 'Crazy Camper: CampingCheck',
    headerSubtitle: 'Controlli intelligenti di partenza e arrivo da e verso campeggi, aree sosta e soste notturne',
    tagline: 'Controlli intelligenti di partenza e arrivo da e verso campeggi, aree sosta e soste notturne',
    heroTitle: 'Non dimenticare mai più piedini, gas o scarico dell’acqua.',
    heroSubtitle:
      'Controlli intelligenti di partenza e arrivo da e verso campeggi, aree sosta e soste notturne — per roulotte e camper estate e inverno, più il minigioco Camping Slalom in 7 lingue.',
    continueAsGuest: 'Continua come ospite',
    signInWithGoogle: 'Accedi con Google',
    guestHint: 'Tutto viene salvato localmente nel browser senza bisogno di account.',
    syncHint: 'L’accesso opzionale con Google sincronizza checklist, voci personali e record tra dispositivi.',
    authError: 'Accesso annullato o non riuscito. Riprova o continua come ospite.',
    signedInAs: 'Connesso come',
    guestModeLabel: 'Modalità ospite (locale)',
    signOut: 'Esci',
    syncActive: 'Sincronizzazione attiva',
    tabs: {
      checklist: 'Checklist',
      slalom: 'Minigioco: Camping Slalom',
      moreApps: 'Altre app Crazy Camper',
    },
    theme: {
      day: 'Giorno',
      night: 'Notte',
      summer: 'Estate',
      winter: 'Inverno',
      switchTheme: 'Cambia tema chiaro/scuro',
    },
    filters: {
      title: 'Impostazioni del campeggio',
      collapse: 'Nascondi filtri',
      expand: 'Mostra filtri',
      vehicle: 'Veicolo',
      caravan: 'Roulotte',
      motorhome: 'Camper',
      campType: 'Tipo di sosta',
      overnight: 'Sosta breve',
      overnightSub: 'Area sosta',
      extended: 'Soggiorno lungo',
      extendedSub: 'Settimane',
      seasonal: 'Stagionale',
      seasonalSub: 'Piazzola fissa',
      season: 'Stagione',
      summer: 'Estate',
      winter: 'Inverno',
      seasonalMode: 'Modalità stagionale',
      visitMode: 'Visita / Lascia sul posto',
      startEndMode: 'Inizio / Fine stagione',
      phase: 'Fase',
      arrival: 'Arrivo',
      departure: 'Partenza',
      phaseVisitArrival: 'Arrivo (visita)',
      phaseVisitDeparture: 'Lascia in sicurezza',
      phaseSeasonStart: 'Inizio stagione',
      phaseSeasonEnd: 'Fine stagione',
    },
    checklist: {
      progressLabel: 'Completato',
      doneCount: 'fatti',
      allDoneTitle: 'Ottimo lavoro! Tutto è stato controllato.',
      allDoneSubtitle: 'Questa fase è completata — goditi la sosta o buon viaggio!',
      importantBadge: 'Importante',
      winterBadge: 'Inverno',
      addCustomTitle: 'Aggiungi voce personalizzata',
      addCustomPlaceholder: 'Es. Portare carbonella o controllare cinghie tendalino...',
      markImportant: 'Importante',
      addButton: 'Aggiungi',
      deleteCustom: 'Elimina voce',
      resetView: 'Azzera spunte (questa vista)',
      resetAll: 'Azzera tutte le checklist',
      confirmResetViewTitle: 'Azzerare le spunte in questa vista?',
      confirmResetViewBody: 'Tutte le spunte nella lista corrente verranno rimosse. Le tue voci personalizzate restano salvate.',
      confirmResetAllTitle: 'Azzerare tutte le checklist?',
      confirmResetAllBody: 'Tutte le spunte in ogni combinazione verranno rimosse. Le tue voci personalizzate restano salvate.',
      cancel: 'Annulla',
      confirm: 'Azzera',
      emptyCustomHint: 'Nessuna voce personalizzata aggiunta per questa combinazione.',
      categories: {
        pitchSetup: 'Piazzola e Piazzamento',
        seasonalSetup: 'Allestimento Stagionale',
        utilities: 'Corrente, Gas e Acqua',
        heatingWinter: 'Riscaldamento e Sicurezza Invernale',
        interiorGear: 'Interni e Attrezzatura',
        hitchSafety: 'Aggancio e Sicurezza Stradale',
        custom: 'Voci personalizzate',
      },
    },
    slalom: {
      title: 'Camping Slalom',
      subtitle: 'Fai slalom tra camper e roulotte parcheggiati senza graffiare la carrozzeria.',
      selectVehicle: 'Scegli mezzo',
      motorhomeTitle: 'Camper',
      motorhomeDesc: 'Agile con sterzo diretto',
      caravanTitle: 'Roulotte',
      caravanDesc: 'Treno più lungo con fisica da rimorchio',
      score: 'Superati',
      best: 'Record',
      speed: 'Velocità',
      startGame: 'Inizia corsa',
      playAgain: 'Gioca ancora',
      pause: 'Pausa',
      resume: 'Riprendi',
      pausedTitle: 'In pausa',
      gameOverTitle: 'Ahi! Urto in campeggio',
      newRecord: 'Nuovo record!',
      passedRigs: 'mezzi superati',
      soundOn: 'Audio sì',
      soundOff: 'Audio no',
      controlsHint: 'Guida trascinando sulla pista, con i pulsanti sotto o con Frecce / A–D.',
      steerLeft: 'Sinistra',
      steerRight: 'Destra',
    },
    menu: {
      openMenu: 'Menu',
      account: 'Account e sync',
      donate: 'Dona',
      about: 'Info su CampingCheck',
      privacy: 'Privacy e termini',
      installApp: 'Installa app',
      installIOS: 'Aggiungi a Home',
    },
    donate: {
      buttonLabel: 'Dona',
      bannerTitle: 'Ti piace CampingCheck?',
      bannerBody: 'L’app è completamente priva di pubblicità e tracciamento. Offri un caffè da campeggio allo sviluppatore!',
      bannerCta: 'Sostieni con una donazione',
      dismiss: 'Chiudi',
    },
    about: {
      title: 'Info su CampingCheck',
      versionLabel: 'Versione 1.0',
      description:
        'CampingCheck è pensato per controlli intelligenti di partenza e arrivo da e verso campeggi, aree sosta e soste notturne — per roulotte e camper tutto l’anno, più Camping Slalom.',
      developedBy: 'Sviluppato da Crazy Camper 2026.',
      supportText: 'Vuoi sostenere lo sviluppo continuo e l’hosting su campingcheck.crazycamper.org?',
      privacyLink: 'Leggi privacy e termini d’uso',
      close: 'Chiudi',
    },
    privacy: {
      title: 'Informativa sulla privacy e termini d’uso',
      updated: 'Aggiornata 2026 · campingcheck.crazycamper.org',
      backToApp: 'Torna a CampingCheck',
      close: 'Chiudi',
      intro:
        'La tua privacy è importante. CampingCheck è 100 % gratuita e senza pubblicità, senza tracker di terze parti e non vende dati personali.',
      sections: [
        {
          heading: '1. Modalità ospite e archiviazione locale',
          body: 'In modalità ospite, tutte le voci spuntate, le voci personalizzate, la lingua, la stagione, il veicolo scelto e il record dello slalom vengono salvati solo localmente nel localStorage del browser. Nessun dato viene inviato a server esterni.',
        },
        {
          heading: '2. Accesso opzionale con Google e sincronizzazione cloud',
          body: 'Se scegli di accedere con Google, Firebase Authentication e Cloud Firestore vengono usati esclusivamente per identificare il tuo account e sincronizzare preferenze, checklist e record tra i tuoi dispositivi. Ogni utente può accedere solo ai propri dati.',
        },
        {
          heading: '3. Audio locale in Camping Slalom',
          body: 'Tutti gli effetti sonori di Camping Slalom vengono sintetizzati localmente nel browser tramite Web Audio API, senza streaming né accesso al microfono.',
        },
        {
          heading: '4. Donazioni volontarie (Carta / Apple Pay / Google Pay)',
          body: 'Se scegli di offrirci un caffè da campeggio o fare una donazione volontaria, si apre una pagina di pagamento esterna (ad es. Stripe con carta, Apple Pay e Google Pay) in una nuova scheda. CampingCheck non tratta né memorizza mai dati di carte o pagamenti.',
        },
        {
          heading: '5. Nessuna pubblicità o tracciamento',
          body: 'L’app non include reti pubblicitarie, script di profilazione o cookie di marketing. Puoi cancellare i dati locali dal browser o disconnetterti da Google in qualsiasi momento.',
        },
        {
          heading: '6. Termini d’uso e link ad altre app Crazy Camper',
          body: 'CampingCheck è fornita gratuitamente così com’è come pratico promemoria di arrivo e partenza. Conducenti e proprietari restano sempre responsabili della sicurezza stradale, dei controlli su gas ed elettricità e delle norme locali. I link alle altre app Crazy Camper (crazycamper.org) si aprono in una nuova scheda secondo le rispettive informative.',
        },
      ],
    },
    pwa: {
      offlineBanner: 'Modalità offline — utilizzo dei dati salvati localmente.',
      installModalTitle: 'Installa CampingCheck',
      installModalSubtitle: 'Aggiungi l’app alla schermata Home per usare checklist e Camping Slalom anche senza internet.',
      offlineNote: 'Una volta installata, l’app si apre a schermo intero e funziona offline.',
      iosTitle: 'iPhone e iPad (Safari)',
      iosStep1: '1. Tocca il pulsante Condividi (quadrato con freccia verso l’alto) in basso in Safari.',
      iosStep2: '2. Scorri verso il basso, scegli "Aggiungi alla schermata Home" e tocca "Aggiungi".',
      androidTitle: 'Android (Chrome)',
      androidStep1: '1. Tocca l’icona del menu (tre puntini) in alto a destra in Chrome.',
      androidStep2: '2. Seleziona "Installa app" o "Aggiungi a schermata Home".',
      desktopTitle: 'Computer (Chrome / Edge)',
      desktopStep1: 'Clicca sull’icona di installazione a destra della barra degli indirizzi oppure apri il menu e scegli "Installa CampingCheck".',
      close: 'Chiudi',
    },
    companion: {
      name: 'Campsite Swe',
      shortDesc: 'Campeggi e aree sosta in Svezia ed Europa',
      description: 'Trova migliaia di aree sosta e campeggi in Svezia ed Europa — con mappa interattiva, recensioni, servizi e link di prenotazione.',
      openButton: 'Apri Campsite Swe',
    },
    ecosystem: {
      title: 'Crazy Camper – Altre app e giochi',
      subtitle: 'Strumenti intelligenti e giochi da campeggio creati per camper, roulotte e vita all’aria aperta.',
      activeLabel: '✓ Sei qui',
      openApp: 'Apri',
      apps: [
        {
          id: 'campsiteSwe',
          name: 'Campsite Swe',
          url: 'https://app.crazycamper.org',
          description: 'Trova migliaia di aree sosta svedesi, campeggi e punti di scarico.',
        },
        {
          id: 'resedagbok',
          name: 'Diario di viaggio e mappa',
          url: 'https://resedagbok.crazycamper.org',
          description: 'Registra viaggi in campeggio, soste GPS, chilometri e ricordi sulla tua mappa.',
        },
        {
          id: 'batteri',
          name: 'Calcolatore sosta libera e batteria',
          url: 'https://batteri.crazycamper.org',
          description: 'Calcola quanti giorni durano batteria, pannelli solari e gas senza colonnina.',
        },
        {
          id: 'koket',
          name: 'Cucina da campeggio',
          url: 'https://koket.crazycamper.org',
          description: 'Ricette pratiche per fuoco vivo, griglia, forno Omnia e fornello a gas in viaggio.',
        },
        {
          id: 'lastvikt',
          name: 'Controllo carico utile e peso totale',
          url: 'https://lastvikt.crazycamper.org',
          description: 'Calcola il carico utile esatto in camper, van e roulotte.',
        },
        {
          id: 'helgtips',
          name: 'Dove andiamo questo weekend?',
          url: 'https://slumpa.crazycamper.org',
          description: 'Estrai la meta perfetta per il weekend con meteo in tempo reale.',
        },
        {
          id: 'campingCheck',
          name: 'CampingCheck',
          url: 'https://campingcheck.crazycamper.org',
          description: 'Controlli intelligenti di partenza e arrivo per campeggio/area sosta più Camping Slalom.',
          active: true,
        },
        {
          id: 'quiz',
          name: 'Grande Quiz Campeggio & Camper',
          url: 'https://quiz.crazycamper.org',
          description: '550+ domande in 7 lingue e sfida mensile.',
        },
        {
          id: 'campingchefen',
          name: 'Crazy Camper: Campingchefen',
          url: 'https://campingchefen.crazycamper.org',
          description: 'Costruisci e gestisci campeggi svedesi in un accogliente gioco tycoon.',
        },
        {
          id: 'packnsurvive',
          name: 'Packa & Överlev',
          url: 'https://packnsurvive.crazycamper.org',
          description: 'Incastra i bagagli nel camper e supera avventure su strada.',
        },
      ],
    },
    coffee: {
      footerButton: 'Offri un caffè da campeggio',
      modalTitle: 'Offri un caffè da campeggio',
      modalBody:
        'Questo strumento è 100 % gratuito e senza pubblicità. Se l’app ti è stata utile in viaggio, offrici pure un caffè così potremo creare ancora più app intelligenti per il campeggio!',
      ctaButton: 'Fai una donazione libera (Carta / Apple Pay / Google Pay)',
      close: 'Chiudi',
    },
    footer: {
      copyright: '© 2026 Crazy Camper · CampingCheck',
      campsiteSwe: 'Campsite Swe',
    },
  },
};
