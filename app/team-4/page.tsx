// גלריה ותקשורת. שייך לצוות 4 (צוות גלריה ותקשורת). כל מה שבתיקייה team-4 שייך לצוות 4 בלבד.
// קומפוננטות של הצוות: app/team-4/_components · תמונות: public/team-4
// הכתובת באתר: /gallery

export default function GalleryPage() {
  return (
    <main className="mx-auto w-full max-w-6xl px-6 py-16">
      <h1 className="text-3xl font-bold">גלריה ותקשורת</h1>
      <p className="mt-4 text-lg opacity-70">כאן צוות גלריה ותקשורת בונה את הגלריה, מהתקשורת ומכתבי התודה.</p>
    </main>
  );
}
