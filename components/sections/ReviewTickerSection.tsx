const reviews = [
  '"Serious espresso, no attitude."',
  '"Best coffee shop in the neighborhood."',
  '"Great music, great bar, great beans."',
  '"A real room to stay in, not just grab-and-go."'
];

const reviewLine = [...reviews, ...reviews];

export function ReviewTickerSection() {
  return (
    <section className="overflow-hidden border-y border-espresso/12 bg-paper py-6 sm:py-4" aria-label="Customer notes">
      <ul className="sr-only">
        {reviews.map((review) => (
          <li key={review}>{review}</li>
        ))}
      </ul>
      <div className="review-marquee whitespace-nowrap" aria-hidden="true">
        {reviewLine.map((review, index) => (
          <span
            key={`${review}-${index}`}
            className="mx-5 inline-flex items-center text-[0.8rem] font-medium uppercase tracking-[0.08em] text-espresso/78 sm:mx-6 sm:text-[0.9rem]"
          >
            <span>{review}</span>
            <span className="ml-5 text-mob-red sm:ml-6">&bull;</span>
          </span>
        ))}
      </div>
    </section>
  );
}
