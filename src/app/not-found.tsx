/** Mirrors the live site's 404 (also what /case-studies-1/ 2/ 3/ currently return). */
export default function NotFound() {
  return (
    <section className="mx-auto max-w-[1400px] px-5 py-20">
      <h1 className="text-[32px] font-bold text-ink">The page can’t be found.</h1>
      <p className="mt-4 text-[#333]">It looks like nothing was found at this location.</p>
    </section>
  );
}
