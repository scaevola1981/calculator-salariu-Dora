export type Language = 'ro' | 'en' | 'fil';

export interface Translations {
  // General
  langLabel: string;
  monthNames: string[];
  monthNamesShort: string[];
  weekDaysShortSunFirst: string[]; // 0=Sun..6=Sat
  weekDaysFullSunFirst: string[];  // 0=Sun..6=Sat
  weekDayLettersMonFirst: string[]; // Mon..Sun

  // NavBar
  navSummary: string;
  navCalendar: string;
  inShift: string;
  start: string;
  stop: string;

  // Dashboard
  prevMonth: string;
  currMonth: string;
  activeShiftTitle: string;
  startedAt: string;
  earnedInShift: string;
  hoursWorked: string;
  decimalTotal: string;
  moneyEarned: string;
  rateLabel: string;
  hoursPerDay: string;
  perDay: string;
  dayPrefix: string;
  today: string;
  workedDay: string;
  dayOff: string;
  maxPerDay: string;
  breakdownTitle: string;
  daySingular: string;
  dayPlural: string;
  workedDaySingular: string;
  workedDayPlural: string;
  leaveLabel: string;
  noDaysWorked: string;
  total: string;

  // CalendarPage
  calendarTitle: string;
  hourlyRateTitle: string;
  perHour: string;
  namePlaceholder: string;
  lastMonthBtn: string;
  currentMonthBtn: string;
  currentMonthBadge: string;
  previousMonthBadge: string;
  legendWorked: string;
  legendLeave: string;
  estimatedIncome: string;
  sendWhatsApp: string;
  exportBackup: string;
  importBackup: string;
  backupSaved: string;
  backupExportError: string;
  backupInvalid: string;
  backupRestored: string;
  backupReadError: string;
  languageTitle: string;

  // WhatsApp Report
  reportTitle: string;
  reportNoDays: string;
  reportLeave: string;
  reportTotalHours: string;
  reportRate: string;
  reportTotal: string;

  // DayEditModal
  editDayTitle: string;
  totalLoggedDay: string;
  moneyValue: string;
  enterIntervalLabel: string;
  entryTimeLabel: string;
  exitTimeLabel: string;
  autoCalcLabel: string;
  saveDayHours: string;
  leaveSectionTitle: string;
  markedAsLeave: string;
  markAsLeaveBtn: string;
  cancelLeaveBtn: string;
  individualLogs: string;
  clearDay: string;
  confirmClearDay: string;
  manualLogNote: string;
  timedShiftNote: string;

  // OnboardingModal
  initialSetupBadge: string;
  welcomeTitle: string;
  welcomeSubtitle: string;
  yourNameLabel: string;
  hourlyRateInputLabel: string;
  startTrackingBtn: string;

  // App Toasts
  shiftStartedUser: string;
  shiftStartedGeneric: string;
  timerMeasuring: string;
  shiftEndedUser: string;
  shiftEndedGeneric: string;

  // UpdateModal
  updateModalSubtitle: string;
  updateModalTitle: string;
  installedNow: string;
  newVersion: string;
  updateReadyDesc: string;
  laterBtn: string;
  updateNowBtn: string;
  downloadingUpdate: string;
  doNotCloseApp: string;
  permissionPromptPrefix: string;
  permissionPromptBold: string;
  permissionPromptSuffix: string;
  continueInstallBtn: string;
  installerStartedTitle: string;
  installerStartedDesc: string;
  retryBtn: string;
  downloadErrorDefault: string;
  installErrorDefault: string;

  // ActivationModal
  activationBadge: string;
  activationTitle: string;
  activationSubtitle: string;
  activationCodeLabel: string;
  activationCodePlaceholder: string;
  activateBtn: string;
  activatingBtn: string;
  activationInvalid: string;
  activationUsedOther: string;
  activationRevoked: string;
  activationNetworkErr: string;
  activationOfflineNote: string;
}

export const TRANSLATIONS: Record<Language, Translations> = {
  ro: {
    langLabel: 'Română',
    monthNames: [
      'Ianuarie', 'Februarie', 'Martie', 'Aprilie', 'Mai', 'Iunie',
      'Iulie', 'August', 'Septembrie', 'Octombrie', 'Noiembrie', 'Decembrie',
    ],
    monthNamesShort: [
      'Ian', 'Feb', 'Mar', 'Apr', 'Mai', 'Iun',
      'Iul', 'Aug', 'Sep', 'Oct', 'Noi', 'Dec',
    ],
    weekDaysShortSunFirst: ['Dum', 'Lun', 'Mar', 'Mie', 'Joi', 'Vin', 'Sâm'],
    weekDaysFullSunFirst: ['Duminică', 'Luni', 'Marți', 'Miercuri', 'Joi', 'Vineri', 'Sâmbătă'],
    weekDayLettersMonFirst: ['L', 'M', 'M', 'J', 'V', 'S', 'D'],

    navSummary: 'Sumar',
    navCalendar: 'Calendar',
    inShift: 'În tură',
    start: 'START',
    stop: 'STOP',

    prevMonth: 'Precedentă',
    currMonth: 'Curentă',
    activeShiftTitle: 'Tură activă în derulare',
    startedAt: 'Pornit la',
    earnedInShift: 'Acumulat în tură',
    hoursWorked: 'Ore Lucrate',
    decimalTotal: 'total zecimal',
    moneyEarned: 'Bani Acumulați',
    rateLabel: 'Tarif:',
    hoursPerDay: 'Ore Lucrate pe Zile',
    perDay: '/ zi',
    dayPrefix: 'Ziua',
    today: 'Azi',
    workedDay: 'Zi lucrată',
    dayOff: 'Liber',
    maxPerDay: 'Maxim:',
    breakdownTitle: 'Desfășurător',
    daySingular: 'zi',
    dayPlural: 'zile',
    workedDaySingular: 'zi lucrată',
    workedDayPlural: 'zile lucrate',
    leaveLabel: 'Concediu',
    noDaysWorked: 'Nicio zi lucrată în această lună',
    total: 'Total',

    calendarTitle: 'Calendar',
    hourlyRateTitle: 'Tarif pe Oră',
    perHour: '€ / oră',
    namePlaceholder: 'Numele tău (ex. Dora)',
    lastMonthBtn: 'Luna trecută',
    currentMonthBtn: 'Luna curentă',
    currentMonthBadge: 'Luna curentă',
    previousMonthBadge: 'Luna precedentă',
    legendWorked: 'Lucrat',
    legendLeave: 'Concediu',
    estimatedIncome: 'Venit estimat',
    sendWhatsApp: 'Trimite Raportul pe WhatsApp',
    exportBackup: 'Export Backup',
    importBackup: 'Import Backup',
    backupSaved: 'Backup JSON salvat!',
    backupExportError: 'Eroare la exportul backup-ului.',
    backupInvalid: 'Fișier backup invalid.',
    backupRestored: 'Backup restaurat cu succes!',
    backupReadError: 'Nu s-a putut citi fișierul JSON.',
    languageTitle: 'Limbă',

    reportTitle: 'Raport Pontaj',
    reportNoDays: 'Nicio zi lucrată în această lună.',
    reportLeave: 'Concediu (CO)',
    reportTotalHours: 'Total Ore',
    reportRate: 'Tarif',
    reportTotal: 'TOTAL',

    editDayTitle: 'Editare Pontaj Zi',
    totalLoggedDay: 'Total Pontat în această zi',
    moneyValue: 'Valoare în bani',
    enterIntervalLabel: 'Introdu intervalul lucrat (intrare - ieșire):',
    entryTimeLabel: 'Ora de intrare',
    exitTimeLabel: 'Ora de ieșire',
    autoCalcLabel: 'Calcul automat:',
    saveDayHours: 'Salvează Orele Zilei',
    leaveSectionTitle: 'Zile de Concediu (CO)',
    markedAsLeave: 'Marcat ca Concediu',
    markAsLeaveBtn: 'Marchează ca Zi de Concediu (CO)',
    cancelLeaveBtn: 'Anulează statutul de Concediu',
    individualLogs: 'Înregistrări individuale',
    clearDay: 'Șterge ziua',
    confirmClearDay: 'Sigur vrei să ștergi toate orele înregistrate pentru',
    manualLogNote: 'Pontaj manual',
    timedShiftNote: 'Tură cronometrată',

    initialSetupBadge: 'Configurare Inițială',
    welcomeTitle: 'Bine ai venit!',
    welcomeSubtitle: 'Introdu numele și tariful tău pe oră pentru a începe pontajul.',
    yourNameLabel: 'Numele tău',
    hourlyRateInputLabel: 'Tarif pe Oră (€/h)',
    startTrackingBtn: 'Începe Pontajul',

    shiftStartedUser: 'Spor la lucru,',
    shiftStartedGeneric: 'Tură pornită!',
    timerMeasuring: 'Cronometrul a început să măsoare timpul.',
    shiftEndedUser: 'Tură încheiată,',
    shiftEndedGeneric: 'Tură încheiată cu succes!',

    updateModalSubtitle: 'Actualizare Aplicație',
    updateModalTitle: 'Versiune nouă disponibilă',
    installedNow: 'Instalat acum',
    newVersion: 'Versiune nouă',
    updateReadyDesc:
      'Există o versiune nouă disponibilă. Actualizarea se face automat în aplicație, iar datele și orele tale rămân intacte.',
    laterBtn: 'Mai târziu',
    updateNowBtn: 'Actualizează',
    downloadingUpdate: 'Se descarcă actualizarea...',
    doNotCloseApp: 'Nu închide aplicația până la finalizare',
    permissionPromptPrefix: 'Activează permisiunea',
    permissionPromptBold: '„Permite din această sursă”',
    permissionPromptSuffix: 'în fereastra de setări Android, apoi apasă butonul de mai jos pentru a finaliza instalarea.',
    continueInstallBtn: 'Continuă instalarea',
    installerStartedTitle: 'Instalator pornit!',
    installerStartedDesc: 'Confirmă instalarea în fereastra sistemului Android.',
    retryBtn: 'Reîncearcă',
    downloadErrorDefault: 'Eroare la descărcarea actualizării.',
    installErrorDefault: 'Nu s-a putut porni instalarea.',

    activationBadge: 'Licență Personală',
    activationTitle: 'Activare Aplicație',
    activationSubtitle: 'Introdu codul unic de activare primit pentru acest telefon.',
    activationCodeLabel: 'Cod de activare',
    activationCodePlaceholder: 'ex. DORA-2026-01',
    activateBtn: 'Activează Aplicația',
    activatingBtn: 'Se verifică codul...',
    activationInvalid: 'Cod invalid. Verifică și încearcă din nou.',
    activationUsedOther: 'Acest cod a fost deja activat pe un alt telefon.',
    activationRevoked: 'Acest cod a fost dezactivat.',
    activationNetworkErr: 'Ai nevoie de internet pentru prima activare.',
    activationOfflineNote: 'După activare, aplicația funcționează 100% offline.',
  },

  en: {
    langLabel: 'English',
    monthNames: [
      'January', 'February', 'March', 'April', 'May', 'June',
      'July', 'August', 'September', 'October', 'November', 'December',
    ],
    monthNamesShort: [
      'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun',
      'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec',
    ],
    weekDaysShortSunFirst: ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'],
    weekDaysFullSunFirst: ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
    weekDayLettersMonFirst: ['M', 'T', 'W', 'T', 'F', 'S', 'S'],

    navSummary: 'Summary',
    navCalendar: 'Calendar',
    inShift: 'On shift',
    start: 'START',
    stop: 'STOP',

    prevMonth: 'Previous',
    currMonth: 'Current',
    activeShiftTitle: 'Active shift running',
    startedAt: 'Started at',
    earnedInShift: 'Earned this shift',
    hoursWorked: 'Hours Worked',
    decimalTotal: 'decimal total',
    moneyEarned: 'Money Earned',
    rateLabel: 'Rate:',
    hoursPerDay: 'Daily Hours Worked',
    perDay: '/ day',
    dayPrefix: 'Day',
    today: 'Today',
    workedDay: 'Worked',
    dayOff: 'Off',
    maxPerDay: 'Max:',
    breakdownTitle: 'Breakdown',
    daySingular: 'day',
    dayPlural: 'days',
    workedDaySingular: 'day worked',
    workedDayPlural: 'days worked',
    leaveLabel: 'Leave',
    noDaysWorked: 'No days worked this month',
    total: 'Total',

    calendarTitle: 'Calendar',
    hourlyRateTitle: 'Hourly Rate',
    perHour: '€ / hr',
    namePlaceholder: 'Your name (e.g. Dora)',
    lastMonthBtn: 'Last month',
    currentMonthBtn: 'This month',
    currentMonthBadge: 'Current month',
    previousMonthBadge: 'Previous month',
    legendWorked: 'Worked',
    legendLeave: 'Leave',
    estimatedIncome: 'Estimated pay',
    sendWhatsApp: 'Send Report on WhatsApp',
    exportBackup: 'Export Backup',
    importBackup: 'Import Backup',
    backupSaved: 'JSON backup saved!',
    backupExportError: 'Failed to export backup.',
    backupInvalid: 'Invalid backup file.',
    backupRestored: 'Backup restored successfully!',
    backupReadError: 'Could not read JSON file.',
    languageTitle: 'Language',

    reportTitle: 'Timesheet Report',
    reportNoDays: 'No days worked this month.',
    reportLeave: 'Leave (CO)',
    reportTotalHours: 'Total Hours',
    reportRate: 'Rate',
    reportTotal: 'TOTAL',

    editDayTitle: 'Edit Day Log',
    totalLoggedDay: 'Total Logged Today',
    moneyValue: 'Earned amount',
    enterIntervalLabel: 'Enter worked shift (clock in - clock out):',
    entryTimeLabel: 'Clock in',
    exitTimeLabel: 'Clock out',
    autoCalcLabel: 'Auto-calculated:',
    saveDayHours: 'Save Day Hours',
    leaveSectionTitle: 'Leave / Vacation (CO)',
    markedAsLeave: 'Marked as Leave',
    markAsLeaveBtn: 'Mark as Leave Day (CO)',
    cancelLeaveBtn: 'Remove Leave Status',
    individualLogs: 'Individual entries',
    clearDay: 'Clear day',
    confirmClearDay: 'Are you sure you want to delete all logged hours for',
    manualLogNote: 'Manual entry',
    timedShiftNote: 'Timed shift',

    initialSetupBadge: 'Initial Setup',
    welcomeTitle: 'Welcome!',
    welcomeSubtitle: 'Enter your name and hourly rate to start tracking hours.',
    yourNameLabel: 'Your name',
    hourlyRateInputLabel: 'Hourly Rate (€/h)',
    startTrackingBtn: 'Start Tracking',

    shiftStartedUser: 'Have a great shift,',
    shiftStartedGeneric: 'Shift started!',
    timerMeasuring: 'The timer is now tracking your shift.',
    shiftEndedUser: 'Shift completed,',
    shiftEndedGeneric: 'Shift completed successfully!',

    updateModalSubtitle: 'App Update',
    updateModalTitle: 'New version available',
    installedNow: 'Installed now',
    newVersion: 'New version',
    updateReadyDesc:
      'A new version is available. The update runs automatically inside the app and all your hours and data stay safe.',
    laterBtn: 'Later',
    updateNowBtn: 'Update',
    downloadingUpdate: 'Downloading update...',
    doNotCloseApp: 'Please do not close the app until finished',
    permissionPromptPrefix: 'Enable',
    permissionPromptBold: '"Allow from this source"',
    permissionPromptSuffix: 'in Android settings, then tap the button below to finish installing.',
    continueInstallBtn: 'Continue install',
    installerStartedTitle: 'Installer launched!',
    installerStartedDesc: 'Confirm the installation in the Android system dialog.',
    retryBtn: 'Retry',
    downloadErrorDefault: 'Failed to download the update.',
    installErrorDefault: 'Could not launch the installer.',

    activationBadge: 'Personal License',
    activationTitle: 'App Activation',
    activationSubtitle: 'Enter the unique activation code provided for this phone.',
    activationCodeLabel: 'Activation code',
    activationCodePlaceholder: 'e.g. DORA-2026-01',
    activateBtn: 'Activate App',
    activatingBtn: 'Verifying code...',
    activationInvalid: 'Invalid code. Please check and try again.',
    activationUsedOther: 'This code is already activated on another phone.',
    activationRevoked: 'This code has been disabled.',
    activationNetworkErr: 'Internet connection is required for first-time activation.',
    activationOfflineNote: 'After activation, the app works 100% offline.',
  },

  fil: {
    langLabel: 'Filipino',
    monthNames: [
      'Enero', 'Pebrero', 'Marso', 'Abril', 'Mayo', 'Hunyo',
      'Hulyo', 'Agosto', 'Setyembre', 'Oktubre', 'Nobyembre', 'Disyembre',
    ],
    monthNamesShort: [
      'Ene', 'Peb', 'Mar', 'Abr', 'May', 'Hun',
      'Hul', 'Ago', 'Set', 'Okt', 'Nob', 'Dis',
    ],
    weekDaysShortSunFirst: ['Lin', 'Lun', 'Mar', 'Miy', 'Huw', 'Biy', 'Sab'],
    weekDaysFullSunFirst: ['Linggo', 'Lunes', 'Martes', 'Miyerkules', 'Huwebes', 'Biyernes', 'Sabado'],
    weekDayLettersMonFirst: ['L', 'M', 'M', 'H', 'B', 'S', 'L'],

    navSummary: 'Buod',
    navCalendar: 'Kalendaryo',
    inShift: 'Nasa shift',
    start: 'SIMULA',
    stop: 'TIGIL',

    prevMonth: 'Nakaraan',
    currMonth: 'Ngayon',
    activeShiftTitle: 'Kasalukuyang shift',
    startedAt: 'Nagsimula ng',
    earnedInShift: 'Kita sa shift',
    hoursWorked: 'Oras ng Trabaho',
    decimalTotal: 'kabuuang desimal',
    moneyEarned: 'Naipong Kita',
    rateLabel: 'Bayad:',
    hoursPerDay: 'Oras Bawat Araw',
    perDay: '/ araw',
    dayPrefix: 'Araw',
    today: 'Ngayon',
    workedDay: 'May pasok',
    dayOff: 'Walang pasok',
    maxPerDay: 'Pinakamataas:',
    breakdownTitle: 'Detalye',
    daySingular: 'araw',
    dayPlural: 'araw',
    workedDaySingular: 'araw na pinasok',
    workedDayPlural: 'araw na pinasok',
    leaveLabel: 'Bakasyon',
    noDaysWorked: 'Walang araw na pinasok ngayong buwan',
    total: 'Kabuuan',

    calendarTitle: 'Kalendaryo',
    hourlyRateTitle: 'Bayad kada Oras',
    perHour: '€ / oras',
    namePlaceholder: 'Iyong pangalan (hal. Dora)',
    lastMonthBtn: 'Nakaraang buwan',
    currentMonthBtn: 'Ngayong buwan',
    currentMonthBadge: 'Ngayong buwan',
    previousMonthBadge: 'Nakaraang buwan',
    legendWorked: 'Pinasok',
    legendLeave: 'Bakasyon',
    estimatedIncome: 'Tinatayang kita',
    sendWhatsApp: 'Ipadala ang Ulat sa WhatsApp',
    exportBackup: 'I-export Backup',
    importBackup: 'I-import Backup',
    backupSaved: 'Na-save ang JSON backup!',
    backupExportError: 'May error sa pag-export ng backup.',
    backupInvalid: 'Hindi wastong backup file.',
    backupRestored: 'Matagumpay na naibalik ang backup!',
    backupReadError: 'Hindi mabasa ang JSON file.',
    languageTitle: 'Wika',

    reportTitle: 'Ulat ng Oras',
    reportNoDays: 'Walang araw na pinasok ngayong buwan.',
    reportLeave: 'Bakasyon (CO)',
    reportTotalHours: 'Kabuuang Oras',
    reportRate: 'Bayad',
    reportTotal: 'KABUUAN',

    editDayTitle: 'I-edit ang Araw',
    totalLoggedDay: 'Kabuuang Oras sa Araw na Ito',
    moneyValue: 'Halaga sa pera',
    enterIntervalLabel: 'Ilagay ang oras ng pasok at labas:',
    entryTimeLabel: 'Oras ng pasok',
    exitTimeLabel: 'Oras ng labas',
    autoCalcLabel: 'Awtomatikong kuwenta:',
    saveDayHours: 'I-save ang Oras',
    leaveSectionTitle: 'Araw ng Bakasyon (CO)',
    markedAsLeave: 'Naka-marka bilang Bakasyon',
    markAsLeaveBtn: 'Markahan bilang Bakasyon (CO)',
    cancelLeaveBtn: 'Alisin ang Bakasyon',
    individualLogs: 'Mga indibidwal na tala',
    clearDay: 'Burahin ang araw',
    confirmClearDay: 'Sigurado ka bang burahin ang lahat ng oras para sa',
    manualLogNote: 'Manu-manong tala',
    timedShiftNote: 'Oras na naitala',

    initialSetupBadge: 'Unang Pag-setup',
    welcomeTitle: 'Maligayang pagdating!',
    welcomeSubtitle: 'Ilagay ang iyong pangalan at bayad kada oras upang magsimula.',
    yourNameLabel: 'Iyong pangalan',
    hourlyRateInputLabel: 'Bayad kada Oras (€/h)',
    startTrackingBtn: 'Simulan',

    shiftStartedUser: 'Magandang trabaho,',
    shiftStartedGeneric: 'Nagsimula ang shift!',
    timerMeasuring: 'Sinusukat na ng timer ang iyong oras.',
    shiftEndedUser: 'Tapos na ang shift,',
    shiftEndedGeneric: 'Matagumpay na natapos ang shift!',

    updateModalSubtitle: 'Update ng App',
    updateModalTitle: 'May bagong bersyon',
    installedNow: 'Kasalukuyan',
    newVersion: 'Bagong bersyon',
    updateReadyDesc:
      'May bagong bersyon na magagamit. Awtomatikong mag-a-update ang app at ligtas ang lahat ng iyong oras at datos.',
    laterBtn: 'Mamaya na',
    updateNowBtn: 'I-update',
    downloadingUpdate: 'Dina-download ang update...',
    doNotCloseApp: 'Huwag isara ang app hanggang matapos',
    permissionPromptPrefix: 'I-on ang',
    permissionPromptBold: '"Allow from this source"',
    permissionPromptSuffix: 'sa Android settings, pagkatapos pindutin ang button sa ibaba.',
    continueInstallBtn: 'Ituloy ang pag-install',
    installerStartedTitle: 'Nagsimula ang pag-install!',
    installerStartedDesc: 'Kumpirmahin ang pag-install sa Android dialog.',
    retryBtn: 'Subukan muli',
    downloadErrorDefault: 'Nabigo ang pag-download ng update.',
    installErrorDefault: 'Hindi masimulan ang pag-install.',

    activationBadge: 'Personal na Lisensya',
    activationTitle: 'Pag-activate ng App',
    activationSubtitle: 'Ilagay ang natatanging activation code para sa teleponong ito.',
    activationCodeLabel: 'Activation code',
    activationCodePlaceholder: 'hal. DORA-2026-01',
    activateBtn: 'I-activate ang App',
    activatingBtn: 'Sinusuri ang code...',
    activationInvalid: 'Hindi wastong code. Pakisuri at subukan muli.',
    activationUsedOther: 'Ang code na ito ay nagamit na sa ibang telepono.',
    activationRevoked: 'Na-disable ang code na ito.',
    activationNetworkErr: 'Kailangan ng internet para sa unang pag-activate.',
    activationOfflineNote: 'Pagkatapos ma-activate, gumagana ang app nang 100% offline.',
  },
};
