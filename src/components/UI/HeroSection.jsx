import PropTypes from "prop-types";
import { Link } from "react-router-dom";
import { useEffect, useState } from "react";
import { POPUP_CONFIG } from "../../../popupConfig";

function HeroSection({
  title,
  sub_title,
  btn_menu_link,
  btn_menu,
  btn_booking_link,
  btn_booking,
  btn_menu_link_special,
  btn_menu_special,
}) {
  const [offsetY, setOffsetY] = useState(0);

  const hero_bg_desktop = "/images/desktop/nortada-img-1.jpg";
  const hero_bg_mobile = "/images/mobile/gallery/nortada_sala_9-16_4.jpg";

  useEffect(() => {
    const handleScroll = () => {
      setOffsetY(window.scrollY);
    };

    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <section
      id="hero"
      className="d-flex align-items-center position-relative"
      style={{
        "--hero-bg-desktop": `url("${hero_bg_desktop}")`,
        "--hero-bg-mobile": `url("${hero_bg_mobile}")`,
      }}
    >
      {/* PARALLAX BACKGROUND */}
      <div
        className="hero-bg"
        style={{
          transform: `translateY(${offsetY * 0.5}px)`,
        }}
      />

      <div
        className="container position-relative text-center"
        data-aos="zoom-in"
        data-aos-delay="100"
      >
        <div className="row">
          <div className="col-lg-12">
            <h1 className="mb-2">
              <span className="title-brand">{title}</span>
            </h1>

            <h2>{sub_title}</h2>

            <div className="d-flex justify-content-center align-items-center flex-wrap gap-3 mt-4">
              <Link
                to={btn_menu_link}
                className="btn-menu animated fadeInUp scrollto"
              >
                {btn_menu}
              </Link>

              {POPUP_CONFIG.specialNotice.enabled && (
                <Link
                  to={btn_menu_link_special}
                  className="btn-menu animated fadeInUp scrollto"
                >
                  {btn_menu_special}
                </Link>
              )}

              <a
                href="tel:+351219291516"
                className="btn-book animated fadeInUp scrollto"
              >
                {btn_booking}
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

HeroSection.propTypes = {
  title: PropTypes.string.isRequired,
  sub_title: PropTypes.string.isRequired,
  btn_menu_link: PropTypes.string.isRequired,
  btn_menu: PropTypes.string.isRequired,
  btn_booking_link: PropTypes.string.isRequired,
  btn_booking: PropTypes.string.isRequired,
};

export default HeroSection;
