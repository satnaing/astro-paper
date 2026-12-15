# DG-OR04B-03H — Technical library correction manuscript

Status: bilingual editorial draft, not publication approved. 15 December 2026.

This batch continues 03F and 03G. The original extracted texts in artifact 16909525212 were reopened. The five source records remain held; the replacement passages below do not supersede the complete original documents. No original file, registry hash, inventory count, D1 state or release gate changes.

## Source version and application

| Resource | Original blob | Affected section |
| --- | --- | --- |
| Device Migration & Secure Data Transfer | d5c538486d86ccb87c041f06b9caa30e4eca60e3 | Sections 1–4, 5.4–5.5, 6–8, 11 |
| Performance Recovery & Cache Management | 503f0da9c29f8bcd220cb0cc6cefb99b4e4040f9 | Recovery ladder, sections 5–9, 11 |
| Public IP, CGNAT, IPv6, Port Forwarding & Remote Access | 0b909a98bff0ff423041f0db7744d5465a6202c2 | Diagnostic sequence and remote access advice |
| Power Cut: ONT, Modem, Router, FWA, Satellite | 58111aac962d1702ec6973eca58f4c28ac6605dd | Backup design, household worksheet, emergency fallback and market evidence |
| Tablet Troubleshooting Archive | 89d923116d322bdfbcd38b948d3528b4d518badb | Overview, four outline sections, verification stamp |

## C09 — Choose a migration route and verify data

Evidence: the October 2026 guide's route table describes native transfers on compatible Android 17/iOS devices, labels several data types Auto, and specifies rollout dates and example models. The source's p. 2 and retirement section suggest about 30 days' retention. Retain the four routes and verification checklist; replace universal or time-bound assurances with model-specific checks.

EN: Choose the official setup or transfer method for the exact source and destination devices. Supported newer Android and Apple devices may offer direct transfer; otherwise follow the manufacturer's app-based or backup method. Do not assume a software version alone establishes compatibility. Check the actual transfer screen for each data type. Contacts, messages, media, app data, purchases, passkeys, health records and eSIMs may have different restrictions. Keep a verified independent copy of irreplaceable data. An old device should not be erased, traded in or sold until checks are complete and any needed recovery method is available. Retention time depends on your circumstances and trade-in terms; thirty days is not a guarantee or a mandatory waiting period.

DE: Das offizielle Einrichtungs- oder Übertragungsverfahren für die genauen Ausgangs- und Zielgeräte wählen. Unterstützte neuere Android- und Apple-Geräte können eine direkte Übertragung anbieten; andernfalls die App- oder Sicherungsmethode des Herstellers nutzen. Eine Softwareversion allein belegt keine Kompatibilität. Auf dem tatsächlichen Übertragungsbildschirm jede Datenart prüfen. Kontakte, Nachrichten, Medien, App-Daten, Käufe, Passkeys, Gesundheitsdaten und eSIMs können unterschiedlichen Einschränkungen unterliegen. Eine überprüfte unabhängige Kopie unersetzlicher Daten aufbewahren. Das alte Gerät erst löschen, in Zahlung geben oder verkaufen, wenn die Prüfungen abgeschlossen sind und erforderliche Wiederherstellungswege bereitstehen. Die Aufbewahrungsdauer hängt von den Umständen und Rückgabebedingungen ab; dreißig Tage sind weder eine Garantie noch eine verpflichtende Wartezeit.

Verification worksheet: mark each important category as transferred and checked, separately backed up, not supported, or unresolved. Keep the old device if any essential category is unresolved. Cross-reference C03–C05 from 03G.

## C10 — Account and authentication continuity

Evidence: migration section 5.4 permits unencrypted CSV export/import; section 6 suggests deleting temporary backups and exports; the checklist asks users to write down or confirm credentials.

EN: Prefer the official password manager or account transfer method. Do not write passwords into the ONOCRA checklist or email credentials. Avoid plaintext password exports; use them only when necessary under the relevant provider's secure instructions. Treat any exported file as highly sensitive, restrict access and remove temporary copies once migration is verified; deletion does not guarantee all prior copies are gone. Preserve verified backups until no longer needed. Before retiring the old device, confirm each essential account, authenticator, security key and recovery option works. Contact the carrier through verified channels for eSIM transfer or reissue; check calling, messaging and mobile data before losing access to the old device.

DE: Die offizielle Methode des Passwortmanagers oder Kontodienstes bevorzugen. Keine Passwörter in die ONOCRA-Checkliste eintragen oder per E-Mail versenden. Klartext-Passwortexporte vermeiden und nur bei Bedarf gemäß den sicheren Anleitungen des jeweiligen Anbieters nutzen. Exportdateien als besonders vertraulich behandeln, Zugriff beschränken und temporäre Kopien nach überprüfter Übertragung entfernen; Löschen garantiert nicht, dass alle früheren Kopien verschwunden sind. Überprüfte Sicherungen bis zum Ende des Bedarfs aufbewahren. Vor der Außerbetriebnahme des alten Geräts die Funktion jedes wichtigen Kontos, Authenticators, Sicherheitsschlüssels und Wiederherstellungswegs prüfen. Für eSIM-Übertragung oder Neuausstellung den Mobilfunkanbieter über verifizierte Kanäle kontaktieren; Telefonie, Nachrichten und mobile Daten prüfen, bevor der Zugang zum alten Gerät verloren geht.

## C11 — Performance recovery: risk-aware ladder

Evidence: the legacy recovery ladder and iPhone equivalents label some restarts or recovery actions as None; the guide also includes cache partition and factory reset procedures. Retain escalation ordering but replace absolute risk labels. Do not reproduce universal hardware-button sequences.

EN: Stop if the device is damaged, swollen or excessively hot (C01). Save work when possible, then try a normal restart, review storage and app updates, and use supported built-in diagnostics. Restarting or closing an app can lose unsaved work. Clearing a cache may remove temporary or offline content; clearing app data or uninstalling can erase local files and settings. Verify what a specific command does before selecting it. Avoid third-party booster apps and changes to developer settings as routine household maintenance. Follow exact manufacturer recovery instructions only. On a supported Apple restore screen, an offered Update may preserve personal data; Restore erases the device. A recovery update can still fail. Do not enter low-level recovery or select wipe commands merely to improve speed. Escalate to qualified support if the model or option is uncertain.

DE: Bei Beschädigung, aufgeblähtem Akku oder übermäßiger Hitze anhalten (C01). Wenn möglich Arbeit speichern, dann einen normalen Neustart versuchen, Speicher und App-Updates prüfen und unterstützte integrierte Diagnosen nutzen. Beim Neustart oder Schließen einer App kann ungespeicherte Arbeit verloren gehen. Das Leeren eines Caches kann temporäre oder Offline-Inhalte entfernen; das Löschen von App-Daten oder Deinstallieren kann lokale Dateien und Einstellungen löschen. Vor dem Auswählen die Wirkung des konkreten Befehls prüfen. Drittanbieter-Booster und Änderungen an Entwickleroptionen nicht als regelmäßige Haushaltswartung einsetzen. Nur die genaue Wiederherstellungsanleitung des Herstellers befolgen. Bei einem unterstützten Apple-Wiederherstellungsbildschirm kann die angebotene Option Aktualisieren persönliche Daten erhalten; Wiederherstellen löscht das Gerät. Auch ein Wiederherstellungsupdate kann fehlschlagen. Keine systemnahen Wiederherstellungsmodi oder Löschbefehle allein zur Beschleunigung nutzen. Bei unklarem Modell oder unklarer Option qualifizierten Support hinzuziehen.

## C12 — Reset and diagnostic data

Evidence: sections 6–7 contain reset routes, generic charging and clean-device diagnostic claims; section 9 discusses logs and photographs of recovery screens.

EN: A factory reset is a last resort for an authorized owner. Verify independent backups, account access, eSIM and authentication recovery first. If data cannot be preserved, discuss the consequences with official support before proceeding. Do not remove ownership protections for ordinary performance troubleshooting. For a legitimate sale or repair, follow the manufacturer's specific handover instructions. Use safe compatible charging equipment only. Test the device after recovery, but do not infer a proven hardware or software diagnosis from one test. Logs and screenshots can contain identifiers, account details and personal information; share only necessary, redacted material through verified support channels. Do not post passwords, codes, tokens or full device identifiers.

DE: Das Zurücksetzen auf Werkseinstellungen ist für berechtigte Eigentümer die letzte Maßnahme. Zuerst unabhängige Sicherungen, Kontozugänge sowie eSIM- und Authentifizierungswiederherstellung prüfen. Wenn Daten nicht erhalten werden können, die Folgen zuvor mit dem offiziellen Support klären. Eigentumsschutz nicht für gewöhnliche Leistungsprobleme entfernen. Bei berechtigtem Verkauf oder Reparatur die spezifische Übergabeanleitung des Herstellers befolgen. Nur sicheres kompatibles Ladezubehör verwenden. Nach der Wiederherstellung testen, aber aus einem einzelnen Test keine gesicherte Hardware- oder Softwarediagnose ableiten. Protokolle und Bildschirmfotos können Kennungen, Kontodaten und personenbezogene Informationen enthalten; nur erforderliche, bereinigte Daten über verifizierte Supportkanäle teilen. Keine Passwörter, Codes, Tokens oder vollständigen Gerätekennungen veröffentlichen.

## C13 — Remote access and provider evidence

Evidence: the original guide distinguishes RFC 1918 private addresses, RFC 6598 shared address space, IPv6, double NAT and provider-specific plan behavior. Preserve its useful diagnostic and Step 4 evidence structure. Clarify that address clues do not alone establish provider configuration.

EN: For household remote access, first confirm that the service is needed and supported on the exact device and broadband plan. Prefer a maintained vendor-supported secure access option or a professionally configured VPN or relay, with strong authentication, minimum access and current updates. A relay is not automatically secure merely because it avoids inbound port forwarding. Keep the router firewall enabled; do not expose camera, storage or router management interfaces directly to the internet or disable protections to make a connection work. Address ranges and differences between WAN and observed public addresses are diagnostic clues, not a complete proof of ISP behavior. Obtain provider confirmation before changing gateway modes. Preserve voice, IPTV and managed equipment settings. Record only necessary, redacted diagnostic information.

DE: Für den Fernzugriff im Haushalt zuerst prüfen, ob der Dienst erforderlich ist und vom konkreten Gerät und Breitbandtarif unterstützt wird. Eine gepflegte, vom Hersteller unterstützte sichere Zugriffslösung oder ein fachgerecht eingerichtetes VPN beziehungsweise Relay mit starker Authentifizierung, minimalen Zugriffsrechten und aktuellen Updates bevorzugen. Ein Relay ist nicht allein deshalb sicher, weil keine eingehende Portweiterleitung erforderlich ist. Router-Firewall aktiviert lassen; Verwaltungsoberflächen von Kameras, Speichern oder Routern nicht direkt im Internet freigeben und keine Schutzfunktionen zur Verbindungsherstellung abschalten. Adressbereiche und Unterschiede zwischen WAN- und beobachteten öffentlichen Adressen sind Diagnosehinweise, kein vollständiger Nachweis des Anbieterverhaltens. Vor Änderungen des Gateway-Modus eine Bestätigung des Anbieters einholen. Telefonie-, IPTV- und verwaltete Geräteeinstellungen erhalten. Nur notwendige, bereinigte Diagnosedaten erfassen.

This conservative ONOCRA editorial passage is not an independently security-tested network configuration. No step-by-step inbound exposure instructions added.

## C14 — Power interruption and independent fallback

Evidence: the original decision guide already separates powered home equipment from provider-side availability, includes a provider worksheet, and warns against improvised power connections. Retain these strengths. Clarify that theoretical battery energy divided by load is not a guaranteed runtime.

EN: Identify every device needed for connectivity, including the ONT or modem, router, Wi-Fi equipment and digital voice or telecare equipment. Verify the manufacturer's supported backup power arrangement and its actual load, usable energy and limits. A home backup does not guarantee upstream service or emergency calling. Do not improvise mains connections, use incompatible power adapters or operate fuel-powered generators indoors. If communications, medical alarms or telecare are essential, arrange a provider-confirmed alternative in advance and agree a safe test procedure with the responsible service. In the UK, Ofcom says providers must ensure landline-dependent customers can contact emergency services during a power cut; ask the provider about eligibility and the supplied solution. Do not treat UK requirements as worldwide rules. US, German and other local obligations require their own evidence.

DE: Alle für die Verbindung erforderlichen Geräte ermitteln, einschließlich ONT oder Modem, Router, WLAN-Geräten sowie digitaler Telefonie- oder Hausnotruftechnik. Die vom Hersteller unterstützte Notstromlösung, tatsächliche Last, nutzbare Energie und Grenzen prüfen. Eine Notstromversorgung zu Hause garantiert weder die Verfügbarkeit des vorgelagerten Netzes noch Notrufmöglichkeiten. Keine improvisierten Netzanschlüsse oder inkompatiblen Netzteile verwenden und keine kraftstoffbetriebenen Generatoren in Innenräumen betreiben. Bei unverzichtbarer Kommunikation, medizinischen Alarmen oder Hausnotruf vorab eine vom Anbieter bestätigte Alternative organisieren und ein sicheres Prüfverfahren mit dem zuständigen Dienst vereinbaren. Im Vereinigten Königreich müssen Anbieter laut Ofcom gewährleisten, dass auf Festnetz angewiesene Kunden bei Stromausfall die Notdienste erreichen können; Anspruchsvoraussetzungen und bereitgestellte Lösung beim Anbieter erfragen. Britische Vorgaben nicht als weltweite Regeln behandeln. Für die USA, Deutschland und andere Länder sind eigene lokale Nachweise erforderlich.

## C15 — Tablet technical archive classification

Evidence: the two-page archive lists broad planned diagnostic procedures, rather than providing those procedures, and includes a verification stamp dated October 2026.

EN: Editorial reference outline — not an approved troubleshooting manual. This document indexes planned guidance on operating systems, hardware, connectivity, accessories, storage, backups and device administration. Use current model-specific official instructions and the reviewed household guidance when available. For managed devices or parental restrictions, contact the authorized administrator or parent/carer. Do not bypass ownership or supervision controls. Remove the implied verification stamp from any revised outline until a traceable review is completed.

DE: Redaktionelle Referenzübersicht — kein freigegebenes Handbuch zur Fehlerbehebung. Dieses Dokument verzeichnet geplante Hinweise zu Betriebssystemen, Hardware, Verbindungen, Zubehör, Speicher, Sicherungen und Geräteverwaltung. Aktuelle offizielle modellspezifische Anleitungen und, sofern verfügbar, überprüfte Haushaltshinweise nutzen. Bei verwalteten Geräten oder elterlichen Einschränkungen an berechtigte Administratoren beziehungsweise Eltern oder Betreuungspersonen wenden. Eigentums- und Aufsichtsschutz nicht umgehen. Den Eindruck einer bereits erfolgten Verifizierung in einer überarbeiteten Übersicht entfernen, bis eine nachvollziehbare Prüfung abgeschlossen ist.

## Source check and release boundary

Retrieved 15 December 2026: official search results establish the following limited claims. Full model applicability, localized German source pages and the original source links still need inspection.

- Apple Android-to-iPhone setup (UK): https://support.apple.com/en-gb/118670
- Google iPhone-to-Android transfer: https://support.google.com/android/answer/13626960?hl=en
- Google Android-to-Android transfer: https://support.google.com/android/answer/13761358?hl=en-en
- Google backup limitations: https://support.google.com/android/answer/2819582/back-up-or-restore-data-on-your-android-device
- Google reset requirements: https://support.google.com/android/answer/6088915?hl=en
- Apple restore screen update versus restore: https://support.apple.com/en-us/108969
- Apple recovery instructions: https://support.apple.com/en-us/118106
- Ofcom digital landline power-cut guidance: https://www.ofcom.org.uk/phones-and-broadband/landline-phones/future-of-landline-calls?language=en

The network security section is a conservative editorial revision, not a fresh independent standards audit. No new precise legal, product compatibility or regional runtime claims are approved. The remaining three priority legal/contract documents (carrier unlocking, right to repair, broadband contracts) require a separate current jurisdiction-specific evidence pass. All 25 other library documents remain awaiting substantive screening. Original assets and direct public-directory paths remain unchanged. Complete English/German review, source verification, rights, accessibility, visual inspection and controlled delivery are required before replacing or approving assets.
