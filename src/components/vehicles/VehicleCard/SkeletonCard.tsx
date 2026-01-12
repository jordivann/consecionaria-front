import "./SkeletonCard.css";

export default function SkeletonCard() {
  return (
    <article className="skeleton-card">
      <div className="skeleton-card__image"></div>
      <div className="skeleton-card__content">
        <div className="skeleton-card__title"></div>
        <div className="skeleton-card__meta"></div>
        <div className="skeleton-card__footer">
          <div className="skeleton-card__price"></div>
          <div className="skeleton-card__button"></div>
        </div>
      </div>
    </article>
  );
}
