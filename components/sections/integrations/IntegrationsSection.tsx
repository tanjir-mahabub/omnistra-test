import IntegrationIcon from "./IntegrationIcon"
import { INTEGRATION_ICONS } from "./integrations.data"

const integrationDesktopBg = "/assets/integration_desktop_bg.png"
const integrationMobileBg = "/assets/integration_mobile_bg.png"

export default function IntegrationsSection() {
  return (
    <section className="sc-section--integrations" id="integrations">
      <div className="sc-integrations__inner">

        <div className="sc-integrations__bg">
          <img
            className="sc-integrations__bg-img sc-integrations__bg-img--desktop"
            src={integrationDesktopBg}
          />

          <img
            className="sc-integrations__bg-img sc-integrations__bg-img--mobile"
            src={integrationMobileBg}
          />
        </div>

        <div className="sc-integrations__line" aria-hidden="true">
          <svg viewBox="0 0 4 653" preserveAspectRatio="none" width="100%" height="100%">
            <use href="#svg1240282958_653" />
          </svg>
        </div>

        <div className="sc-integrations__icons">
          {INTEGRATION_ICONS.map((icon) => (
            <IntegrationIcon key={icon.num} {...icon} />
          ))}
        </div>

        <div className="sc-integrations__domu-wrap">
          <div className="sc-integrations__domu-icon" aria-hidden="true">
            <svg viewBox="0 0 101 101">
              <use href="#svg923427850_3113" />
            </svg>
          </div>
        </div>

        <div className="sc-integrations__title-wrap">
          <h2 className="sc-integrations__title">
            One platform, unlimited integrations
          </h2>
        </div>

      </div>
    </section>
  )
}