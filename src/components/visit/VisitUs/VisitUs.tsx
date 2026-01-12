import "./VisitUs.css";
import { useInView } from "../../../hooks/useInView";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faLocationDot,
  faPhone,
  faEnvelope,
  faClock,
} from "@fortawesome/free-solid-svg-icons";

export default function VisitUs() {
  const { ref, isVisible } = useInView<HTMLDivElement>();

  return (
    <section
      ref={ref}
      className={`visit-us ${isVisible ? "is-visible" : ""}`}
    >
      <div className="visit-us__container">

        {/* LEFT */}
        <div className="visit-us__content">
          <h2 className="visit-us__title">Visitános</h2>

          <p className="visit-us__description">
            Estamos ubicados en el corazón de Córdoba Capital.
            Vení a conocer tu próximo auto y tomamos un café.
          </p>

          <ul className="visit-us__list">
            <li className="visit-us__item">
              <span className="visit-us__icon">
                <FontAwesomeIcon icon={faLocationDot} />
              </span>
              <div>
                <strong>Dirección</strong>
                <p>
                  Av. Alem Nº 351, Bº Gral Bustos<br />
                  Córdoba Capital, Argentina
                </p>
              </div>
            </li>

            <li className="visit-us__item">
              <span className="visit-us__icon">
                <FontAwesomeIcon icon={faPhone} />
              </span>
              <div>
                <strong>Teléfonos</strong>
                <p>
                  +54 9 (351) 802-5427<br />
                  +54 9 (351) 631-3195
                </p>
              </div>
            </li>

            <li className="visit-us__item">
              <span className="visit-us__icon">
                <FontAwesomeIcon icon={faEnvelope} />
              </span>
              <div>
                <strong>Email</strong>
                <p>comercialautoalem@gmail.com</p>
              </div>
            </li>

            <li className="visit-us__item">
              <span className="visit-us__icon">
                <FontAwesomeIcon icon={faClock} />
              </span>
              <div>
                <strong>Horarios</strong>
                <p>
                  Lunes a Viernes: 9:00 – 19:00 hs<br />
                  Sábados: 9:00 – 13:00 hs
                </p>
              </div>
            </li>
          </ul>
        </div>

        {/* RIGHT */}
        <div className="visit-us__map-wrapper">
          <iframe
            title="AutoAlem Showroom"
            src="https://www.google.com/maps?q=Av.+Alem+351+Córdoba+Argentina&output=embed"
            loading="lazy"
          />

          <div className="visit-us__map-card">
            <FontAwesomeIcon icon={faLocationDot} />
            <strong>AutoAlem Showroom</strong>
            <a
              href="https://www.google.com/maps?q=Av.+Alem+351+Córdoba+Argentina"
              target="_blank"
              rel="noopener noreferrer"
            >
              Ver en Google Maps
            </a>
          </div>
        </div>

      </div>
    </section>
  );
}
