# Studiju plānotājs

**Studiju kurss:** Modernās programmēšanas valodas un platformas (DE0598)  
**Praktiskais darbs:** Nr. 6  
**Projekta versija:** 1.0.0

## 1. Projekta apraksts

“Studiju plānotājs” ir mobilās lietotnes prototips, kas palīdz studentiem organizēt studiju uzdevumus, pārvaldīt izpildes termiņus un sekot līdzi uzdevumu izpildes progresam. Dati tiek glabāti lokāli, tāpēc pamatfunkcionalitātei nav nepieciešams serveris vai interneta savienojums.

## 2. Funkcionalitāte

- Studiju uzdevumu saraksta attēlošana un tukša saraksta apstrāde.
- Uzdevumu pievienošana, rediģēšana un dzēšana ar apstiprinājumu.
- Izpildes statusa maiņa.
- Obligātā nosaukuma un datuma validācija.
- Neobligāta termiņa izvēle kalendārā latviešu valodā.
- Filtrēšana pēc izpildes statusa: visi, aktīvie un izpildītie uzdevumi.
- Izpildīto uzdevumu progresa attēlošana procentos.
- Nokavēto, neizpildīto uzdevumu izcelšana sarkanā krāsā.
- Lokāla uzdevumu saglabāšana un atjaunošana pēc lietotnes atkārtotas palaišanas.

## 3. Izmantotās tehnoloģijas

| Tehnoloģija | Versija | Pielietojums |
| --- | --- | --- |
| Node.js | 24.17.0 | Izstrādes vide |
| npm | 11.13.0 | Pakotņu pārvaldība |
| Expo | 58.1.0 | Izstrādes platforma |
| React | 19.3.0 | Komponentes un stāvokļa pārvaldība |
| React Native | 0.88.1 | Mobilā lietotāja saskarne |
| TypeScript | 6.0.3 | Programmēšanas valoda |
| Expo Router | 58.0.33 | Navigācija |
| AsyncStorage | 2.2.0 | Lokālā datu glabāšana |
| React Native Calendars | 1.1314.0 | Termiņa izvēle |
| React Native Web | 0.21.4 | Tīmekļa platformas atbalsts |
| React DOM | 19.3.0 | Saskarnes attēlošana tīmeklī |

## 4. Tehnoloģiju izvēles pamatojums

Mobilās lietotnes “Studiju plānotājs” izstrādei tika izvēlēta starpplatformu (cross-platform) pieeja, izmantojot React Native ietvaru, TypeScript programmēšanas valodu un Expo izstrādes platformu. Mērķplatforma ir Android, vienlaikus saglabājot iespēju pielāgot lietotni iOS un tīmekļa videi, izmantojot kopīgu pirmkodu. Šāda pieeja samazina atsevišķu platformu izstrādei un uzturēšanai nepieciešamo laiku.

React Native izvēle ir saistīta ar izstrādātāja līdzšinējām zināšanām JavaScript un React tehnoloģijās. TypeScript nodrošina statisko datu tipu pārbaudi, kas palīdz savlaicīgi identificēt kļūdas un uzlabo pirmkoda pārskatāmību. Expo vienkāršo projekta konfigurēšanu, palaišanu un testēšanu, savukārt Expo Router nodrošina navigāciju, izmantojot failu sistēmā definētus maršrutus.

Lietotnes stāvokļa pārvaldībai tiek izmantots React Context un React Hooks, bet lokālai datu saglabāšanai – AsyncStorage bibliotēka. Šis risinājums ļauj izmantot ierīces lokālo atmiņu, neveidojot serveri vai atsevišķu datubāzi. React Native Calendars nodrošina skārienvadībai piemērotu termiņa izvēles saskarni. Atkārtoti izmantojamas komponentes un datu glabāšanas loģikas nodalīšana atvieglo turpmākās izmaiņas un uzturēšanu.

Galvenie ierobežojumi ir datu sinhronizācijas neesamība starp ierīcēm un lokāli saglabāto datu šifrēšanas trūkums. Sarežģītāku ierīces funkciju integrācijai var būt nepieciešama papildu konfigurācija vai platformai specifisks kods. Tomēr praktiskā darba ietvaros izvēlētā pieeja nodrošina nepieciešamo funkcionalitāti, pārskatāmu arhitektūru un iespēju nākotnē paplašināt lietotni.

## 5. Instalēšana un palaišana

### Priekšnosacījumi

- Node.js un npm (izstrādē izmantotas iepriekš norādītās versijas).
- Mobilajai testēšanai – Android ierīce ar projektam saderīgu Expo Go versiju vai Android emulators ar atbilstošu Expo klientu.

Atver projekta mapi terminālī un instalē atkarības:

```bash
npm install
```

Ja projektā ir `package-lock.json`, identisku atkarību instalēšanai var izmantot `npm ci` komandas `npm install` vietā.

Palaid izstrādes serveri:

```bash
npx expo start
```

- Tīmeklis: terminālī nospied `w` vai atver `http://localhost:8081`.
- Android tālrunis: atver Expo Go un noskenē QR kodu; datoram un tālrunim jābūt savstarpēji sasniedzamiem tīklā.
- Android emulators: palaid konfigurētu emulatoru un Expo terminālī nospied `a`.

TypeScript tipu pārbaude:

```bash
npx tsc --noEmit
```

## 6. Projekta struktūra

```text
src/
├── app/
│   ├── _layout.tsx
│   ├── index.tsx
│   ├── add.tsx
│   └── edit/
│       └── [id].tsx
├── components/
│   ├── TaskItem.tsx
│   ├── TaskForm.tsx
│   └── DatePicker.tsx
├── context/
│   └── TaskContext.tsx
├── services/
│   └── taskStorage.ts
├── types/
│   └── Task.ts
└── utils/
    └── dateUtils.ts
```

`app` satur ekrānus un navigāciju, `components` – atkārtoti izmantojamas saskarnes komponentes, `context` – kopīgo stāvokli un uzdevumu pārvaldības loģiku, `services` – datu glabāšanas funkcijas, `types` – datu modeli, bet `utils` – datumu apstrādes palīgfunkcijas.

## 7. Datu modelis un glabāšana

```typescript
export type Task = {
  id: string;
  title: string;
  dueDate: string | null;
  isDone: boolean;
};
```

| Lauks | Apraksts |
| --- | --- |
| id | Unikāls uzdevuma identifikators |
| title | Obligāts uzdevuma nosaukums |
| dueDate | Termiņš formātā YYYY-MM-DD vai null |
| isDone | Izpildes statuss |

Uzdevumu masīvs tiek pārveidots JSON formātā ar `JSON.stringify()` un saglabāts AsyncStorage ar atslēgu `study_tasks`. Palaižot lietotni, dati tiek nolasīti un atjaunoti ar `JSON.parse()`. Nokavējuma statuss netiek glabāts atsevišķi: to aprēķina no lokālā datuma, termiņa un izpildes statusa.

## 8. Ierobežojumi

Dati netiek sinhronizēti starp ierīcēm, AsyncStorage dati nav šifrēti, un lietotnei nav lietotāju kontu vai servera. Dzēšot lietotnes datus, saglabātie uzdevumi var tikt zaudēti. Nokavējuma statuss tiek pārrēķināts renderēšanas laikā, nevis automātiski pusnaktī.

## 9. Pārbaudes scenāriji

- [ ] Lietotne palaižas mobilajā ierīcē vai emulatorā.
- [ ] Tukšam sarakstam tiek attēlots paziņojums.
- [ ] Var pievienot uzdevumu un izvēlēties vai noņemt termiņu.
- [ ] Tukšs nosaukums netiek pieņemts.
- [ ] Var mainīt statusu, rediģēt un dzēst uzdevumu.
- [ ] Filtri un progresa indikators darbojas korekti.
- [ ] Nokavēts neizpildīts uzdevums ir izcelts; šodienas un izpildīti uzdevumi nav izcelti.
- [ ] Pēc lietotnes aizvēršanas un atkārtotas palaišanas dati saglabājas.

Atzīmēt scenārijus pēc faktiskas pārbaudes.

## 10. Ekrānattēli

Skatīties mapē screenshots.
