// MapSection.jsx - Seção de localização com Google Maps
// 1 - Sem API key, usa iframe embed do Google Maps
// 2 - Para trocar o local, troque só as 3 constantes abaixo
// 3 - O visual fica em src/styles/index.css, classe .map-section

export default function MapSection() {
  // Endereço que aparece na tela
const endereco = "Rua Dr Henrique, 202 - Castanheira, Belém - PA, CEP 66645-110";
// Link do mapa embutido (iframe)
const mapsEmbed = "https://www.google.com/maps?q=Rua%20Dr%20Henrique%2C%20202%20-%20Castanheira%2C%20Bel%C3%A9m%20-%20PA%2C%2066645-110&output=embed";
// Link para abrir no Google Maps em outra aba
const mapsLink = "https://www.google.com/maps/search/?api=1&query=Rua%20Dr%20Henrique%2C%20202%20-%20Castanheira%2C%20Bel%C3%A9m%20-%20PA%2C%2066645-110";
// Link do WhatsApp da Assistech
const whatsappLink = "https://wa.me/5591985995059?text=Ol%C3%A1%2C%20vim%20pelo%20site%20e%20quero%20um%20or%C3%A7amento";

  return (
    <section className="map-section" id="localizacao">
      <div className="map-container">
        {/* Cabeçalho da seção */}
        <div className="map-header">
          <span className="map-badge">Nossa localização</span>
          <h2 className="map-title">Venha nos visitar em Belém</h2>
          <p className="map-address">{endereco}</p>
        </div>

        {/* Mapa embutido */}
        <div className="map-frame-wrap">
          <iframe
            className="map-frame"
            title="Mapa - Assistech em Castanheira, Belém - PA"
            src={mapsEmbed}
            loading="lazy"
            allowFullScreen
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>

        {/* Ações abaixo do mapa */}
        <div className="map-actions">
          <a className="btn-map" href={mapsLink} target="_blank" rel="noreferrer">
            Abrir no Google Maps
          </a>
          <a className="btn-whatsapp-map" href={whatsappLink} target="_blank" rel="noreferrer">
            Chamar no WhatsApp
          </a>
        </div>
      </div>
    </section>
  );
}