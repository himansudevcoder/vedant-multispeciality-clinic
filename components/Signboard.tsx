import { SITE } from "@/lib/site";

export default function Signboard() {
  return (
    <div className="sign">
      <div className="panel store">
        <p className="pn">Vedant Medicine Store</p>
        <p>
          Ground floor, {SITE.street}-{SITE.postalCode}
        </p>
        <a href={`tel:${SITE.storePhone}`}>{SITE.storePhoneDisplay}</a>
      </div>
      <div className="panel clinic">
        <p className="pn">Vedant Multispeciality Clinic</p>
        <p className="pill">Facilities available</p>
        <ul className="fac">
          <li>
            <b>Patholab</b> <span>Testing and home sample collection</span>
          </li>
          <li>
            <b>X-ray</b> <span>and</span> <b>ECG</b>
          </li>
          <li>
            <b>Dental treatment</b>{" "}
            <span>
              RCT, crowns and bridges, scaling, fillings, orthodontics,
              removable and complete dentures
            </span>
          </li>
          <li>
            <b>Orthopedics</b>{" "}
            <span>
              Bone and joint pain, fracture management, arthritis and sports
              injury care
            </span>
          </li>
          <li>
            <b>General Medicine </b>{" "}
            <span>
              Fever, diabetes, high blood pressure, thyroid and
              cholesterol-related conditions
            </span>
          </li>
          <li>
            <b>Gastroenterology </b>{" "}
            <span>Acidity, peptic ulcer and fatty liver care</span>
          </li>
          <li>
            <b>Physiotherapy </b>{" "}
            <span>
              Pain relief, mobility improvement and injury rehabilitation
            </span>
          </li>
        </ul>
        <p>
          First floor.{" "}
          <a href={`tel:${SITE.clinicPhone}`}>{SITE.clinicPhoneDisplay}</a>
        </p>
      </div>
    </div>
  );
}
