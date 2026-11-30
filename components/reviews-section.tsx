const reviews = [
  {
    quote:
      "The upstairs system was blowing warm air after lunch. They had cold air coming out of the vents before dinner.",
    name: "Dana Alvarez",
    city: "Irvine",
  },
  {
    quote:
      "The tech showed me the furnace igniter before he replaced it and wrote the price range on the estimate. No surprise add-ons.",
    name: "Marcus Nguyen",
    city: "Garden Grove",
  },
  {
    quote:
      "Comfort Club came for the spring tune-up when they said they would. The house has been quiet since.",
    name: "Helen Cho",
    city: "Tustin",
  },
];

export function ReviewsSection() {
  return (
    <section
      id="reviews"
      aria-labelledby="reviews-heading"
      className="scroll-mt-8 border-t-2 border-charcoal bg-white lg:scroll-mt-44"
    >
      <div className="mx-auto max-w-6xl px-4 py-14">
        <h2 id="reviews-heading" className="display text-5xl uppercase sm:text-6xl">
          From the driveway
        </h2>
        <p className="mt-3 max-w-2xl text-lg leading-8">
          Sample reviews written for this demo. These are not real customers and
          not real jobs.
        </p>
        <ul className="mt-8 grid gap-6 lg:grid-cols-3">
          {reviews.map((review) => (
            <li key={review.name} className="border-t-4 border-brand bg-paper p-5">
              <p>
                <span aria-hidden="true" className="text-xl text-brand">
                  ★★★★★
                </span>
                <span className="sr-only">5 out of 5 stars. Sample review.</span>
              </p>
              <blockquote className="mt-3 text-lg leading-8">
                <p>&ldquo;{review.quote}&rdquo;</p>
              </blockquote>
              <p className="mt-4 font-display text-xl uppercase">
                {review.name}
                <span className="mt-1 block font-sans text-base font-normal normal-case text-muted">
                  {review.city}
                </span>
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
