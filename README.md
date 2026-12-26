# Khata

A hotel ERP prototype, made for the BSc thesis *Digital Transformation and ERP Adoption Barriers in Hospitality Management: An Explainable Machine Learning Approach* (Sonargaon University). A khata (খাতা) is the paper register that hotel staff keep beside the computer.

The thesis surveyed 110 employees of five hotels in Bangladesh and proposed eleven improvements to their ERP. This app has all eleven. The "About the research" page shows which finding each one comes from.

## Run it

Needs Node.js 20.19 or newer.

```bash
npm install
```

```bash
npm start
```

Then open http://localhost:3000.

`npm run check` runs the linter, the tests and the production build. The build goes to `dist/`, which any static host can serve. The host must send every address to `index.html`; `public/_redirects` does this on Netlify.

## What it does

| Role | Work |
| --- | --- |
| Front office | Check-in and check-out, bookings, room board, guest bills |
| Housekeeping | Rooms to clean, with a checklist, made for a phone |
| Restaurant | Orders, kitchen status, charging to a table or a room |
| Store | Stock, purchase orders, deliveries |
| Accounts | Night audit, bills, reports |
| HR | Attendance and payroll |
| Management | Overview, work done outside the ERP, reports, extra fields |

It also works offline: changes wait on the device and sync later, and if two clash, a person decides. Practice mode gives new staff a copy of the hotel to try things on. The interface is in Bengali and English.

## Things to try

1. As Front office, check in Shahana Begum.
2. Press **Online** to go offline. In **Bookings**, press **Receive a test booking**, then book a suite for tonight yourself.
3. Press **Offline** to reconnect. The two bookings clash, and Khata asks what to do.
4. As Management, open **Work outside the ERP**.

"Reset the demo" on the start page brings the original hotel back.

## Limits

- There is no server. Data stays in the browser, and the hotel server, booking channels and supplier messages are simulated.
- The hotel, its guests and its figures are made up.
- Hotel staff have not tested it yet.

## Code

- `src/lib/engine.js`: the hotel's rules. Each takes the data and a command and returns new data.
- `src/lib/store.js`: saving, the offline queue, sync and practice mode.
- `src/lib/bn.js`: the Bengali text. A test fails if any English text has no translation.
- `src/data/`: the demo hotel, the roles and the survey figures.
- `src/screens/`, `src/components/`: the interface.

Built with JavaScript, React and Vite.
