import { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft, ArrowRight, Download, ExternalLink, FileText, Info,
  MapPin, MessageCircle, Search, ShieldCheck,
} from 'lucide-react';
import { hygieneServices, services, type Service } from '@/data/services';
import {
  babyChildAgeGroups,
  babyChildExtras,
  babyChildPackages,
  babyChildRegions,
} from '@/data/babyChildPricing';
import {
  ranapBookingTerms,
  ranapCareTiers,
  ranapHourlyRates,
  ranapRegions,
  ranapWeeklyRates,
} from '@/data/ranapPricing';
import {
  rajalRegions,
  rajalServiceTerms,
  rajalStaffNote,
  rajalTiers,
} from '@/data/rajalPricing';

const whatsappNumber = '6289672874600';

function waLink(message: string) {
  return `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
}

function formatRupiah(value: number | null) {
  return value === null ? '—' : `Rp${value.toLocaleString('id-ID')}`;
}

function isRanapService(service: Service) {
  return service.id === 1;
}

function isRajalService(service: Service) {
  return service.id === 3;
}

function isBabyChildService(service: Service) {
  return service.id === 9 || service.id === 10;
}

function isPersonalCareService(service: Service) {
  return service.id === 23;
}

export function InfoTarifPage({
  onBackHome,
  initialRegionId = null,
  onRegionChange,
}: {
  onBackHome: () => void;
  initialRegionId?: string | null;
  onRegionChange?: (regionId: string) => void;
}) {
  const validInitial = initialRegionId && ranapRegions.some((r) => r.id === initialRegionId)
    ? initialRegionId
    : 'solo';
  const [selectedServiceId, setSelectedServiceId] = useState<number | null>(null);
  const [search, setSearch] = useState('');
  const [regionId, setRegionId] = useState(validInitial);
  const [ageGroupId, setAgeGroupId] = useState('all');
  const [ranapRegionId, setRanapRegionId] = useState(validInitial);
  const [ranapTierId, setRanapTierId] = useState('all');
  const [rajalRegionId, setRajalRegionId] = useState(validInitial);
  const [rajalTierId, setRajalTierId] = useState('all');
  const [showPdfPreview, setShowPdfPreview] = useState(false);

  useEffect(() => {
    if (initialRegionId && ranapRegions.some((r) => r.id === initialRegionId)) {
      setRegionId(initialRegionId);
      setRanapRegionId(initialRegionId);
      setRajalRegionId(initialRegionId);
    }
  }, [initialRegionId]);

  const handleSelectRegion = (nextRegionId: string) => {
    setRegionId(nextRegionId);
    setRanapRegionId(nextRegionId);
    setRajalRegionId(nextRegionId);
    onRegionChange?.(nextRegionId);
  };

  const selectedService = useMemo(
    () => services.find((item) => item.id === selectedServiceId) ?? null,
    [selectedServiceId],
  );

  const selectedRegion = useMemo(
    () => babyChildRegions.find((region) => region.id === regionId) ?? babyChildRegions[0],
    [regionId],
  );

  const selectedRanapRegion = useMemo(
    () => ranapRegions.find((region) => region.id === ranapRegionId) ?? ranapRegions[0],
    [ranapRegionId],
  );

  const selectedRajalRegion = useMemo(
    () => rajalRegions.find((region) => region.id === rajalRegionId) ?? rajalRegions[0],
    [rajalRegionId],
  );

  const visibleAgeGroups = useMemo(
    () => (ageGroupId === 'all' ? babyChildAgeGroups : babyChildAgeGroups.filter((group) => group.id === ageGroupId)),
    [ageGroupId],
  );

  const visibleRanapTiers = useMemo(
    () => (ranapTierId === 'all' ? ranapCareTiers : ranapCareTiers.filter((tier) => tier.id === ranapTierId)),
    [ranapTierId],
  );

  const visibleRajalTiers = useMemo(
    () => (rajalTierId === 'all' ? rajalTiers : rajalTiers.filter((tier) => tier.id === rajalTierId)),
    [rajalTierId],
  );

  const filteredServices = useMemo(() => {
    const keyword = search.trim().toLowerCase();
    if (!keyword) return services;
    return services.filter((service) => {
      const extra = isRanapService(service)
        ? 'jaga pasien rs ranap caregiver'
        : isRajalService(service)
          ? 'rajal rawat jalan kontrol poli kursi roda bed'
          : isBabyChildService(service)
            ? 'jaga bayi anak per jam daily'
            : '';
      return `${service.id} ${service.name} ${service.category} ${extra}`.toLowerCase().includes(keyword);
    });
  }, [search]);

  const handleSelectService = (service: Service) => {
    setSelectedServiceId(service.id);
    setShowPdfPreview(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (selectedService && isRajalService(selectedService)) {
    return (
      <section className="page-screen tariff-page">
        <div className="page-width">
          <div className="tariff-topbar">
            <button className="booking-back" onClick={() => setSelectedServiceId(null)}>
              <ArrowLeft size={16} /> Kembali ke 24 layanan
            </button>
          </div>

          <div className="page-title-row page-title-simple">
            <div>
              <span className="section-kicker">Info Tarif · Layanan {String(selectedService.id).padStart(2, '0')}</span>
              <h1>Pendampingan <em>Rajal &amp; Kontrol</em></h1>
              <p>Temani Kontrol di Rumah Sakit / Faskes Lain. {rajalStaffNote}</p>
            </div>
          </div>

          <div className="tariff-region-box">
            <div className="tariff-region-head">
              <MapPin size={17} />
              <strong>Pilih Wilayah (7 Area)</strong>
            </div>
            <div className="tariff-region-tabs" role="tablist" aria-label="Pilih wilayah pricelist rajal">
              {rajalRegions.map((region) => (
                <button
                  key={region.id}
                  type="button"
                  role="tab"
                  aria-selected={region.id === selectedRajalRegion.id}
                  className={region.id === selectedRajalRegion.id ? 'active' : ''}
                  onClick={() => handleSelectRegion(region.id)}
                >
                  {region.label}
                </button>
              ))}
            </div>
          </div>

          <div className="tariff-pdf-bar">
            <div className="tariff-pdf-info">
              <FileText size={20} />
              <div>
                <strong>Dampingcare {selectedRajalRegion.title}</strong>
                <span>File PDF Pricelist Pendampingan Rajal (6 halaman)</span>
              </div>
            </div>
            <div className="tariff-pdf-actions">
              <button
                type="button"
                className="quiet-button"
                onClick={() => setShowPdfPreview((prev) => !prev)}
              >
                <FileText size={15} /> {showPdfPreview ? 'Tutup Preview' : 'Preview PDF'}
              </button>
              <a
                className="quiet-button"
                href={selectedRajalRegion.pdfUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                <ExternalLink size={15} /> Buka PDF
              </a>
              <a
                className="primary-button"
                href={selectedRajalRegion.pdfUrl}
                download={selectedRajalRegion.pdfFileName}
              >
                <Download size={15} /> Unduh PDF
              </a>
            </div>
          </div>

          {showPdfPreview && (
            <div className="tariff-pdf-preview">
              <iframe
                title={`PDF Pricelist Pendampingan Rajal ${selectedRajalRegion.title}`}
                src={selectedRajalRegion.pdfUrl}
              />
            </div>
          )}

          <div className="tariff-disclaimer">
            <Info size={16} />
            <span>Tergantung kondisi pasien. Tarif belum termasuk transportasi dan uang makan.</span>
          </div>

          <div className="tariff-age-tabs" role="tablist" aria-label="Filter kondisi pasien rajal">
            <button
              type="button"
              className={rajalTierId === 'all' ? 'active' : ''}
              onClick={() => setRajalTierId('all')}
            >
              Semua Kondisi
            </button>
            {rajalTiers.map((tier) => (
              <button
                key={tier.id}
                type="button"
                className={rajalTierId === tier.id ? 'active' : ''}
                onClick={() => setRajalTierId(tier.id)}
              >
                {tier.name}
              </button>
            ))}
          </div>

          <div className="tariff-groups-grid">
            {visibleRajalTiers.map((tier) => (
              <div className="tariff-group-card" key={tier.id}>
                <div className="tariff-group-head">
                  <div>
                    <span className="section-kicker">Wilayah: {selectedRajalRegion.title}</span>
                    <h2>{tier.name}</h2>
                    <small>{tier.subtitle}</small>
                  </div>
                </div>
                <div className="tariff-table-wrap">
                  <table className="tariff-table">
                    <thead>
                      <tr>
                        <th>Durasi</th>
                        <th>Mulai dari</th>
                      </tr>
                    </thead>
                    <tbody>
                      {tier.rows.map((row) => (
                        <tr key={row.duration}>
                          {row.price ? (
                            <>
                              <td>{row.duration}</td>
                              <td className="tariff-price">{row.price}</td>
                            </>
                          ) : (
                            <td colSpan={2}>{row.duration}</td>
                          )}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                <p className="tariff-group-note">{tier.note}</p>
              </div>
            ))}
          </div>

          <div className="tariff-info-grid">
            <div className="tariff-info-card">
              <span className="section-kicker">Keterangan</span>
              <h3>Keterangan Layanan</h3>
              <ul>
                {rajalServiceTerms.map(([title, desc]) => (
                  <li key={title}>
                    <strong>{title}</strong>
                    <span>{desc}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="tariff-info-card">
              <span className="section-kicker">Hubungi Kami</span>
              <h3>Informasi &amp; Pemesanan</h3>
              <ul>
                <li>
                  <strong>WA Admin</strong>
                  <span className="tariff-highlight-price">0896-7287-4600</span>
                </li>
                <li>
                  <strong>WA admin belum dibalas?</strong>
                  <span>Bisa ke grup WA di dampingcare.web.id</span>
                </li>
                <li>
                  <strong>Sosmed</strong>
                  <span className="tariff-highlight-price">{selectedRajalRegion.handle}</span>
                </li>
              </ul>
            </div>
          </div>

          <div className="tariff-bottom-cta">
            <div>
              <strong>Butuh konfirmasi tarif atau request durasi lain?</strong>
              <span>Tergantung kondisi pasien. Tarif belum termasuk transportasi (Rp2.000/km) dan uang makan. Tersedia opsi Deal To Pay.</span>
            </div>
            <a
              className="primary-button"
              href={waLink(`Halo kak admin, saya mau tanya Info Tarif Dampingi Pasien Rawat Jalan & Kontrol untuk wilayah ${selectedRajalRegion.title}.`)}
              target="_blank"
              rel="noopener noreferrer"
            >
              <MessageCircle size={16} /> Tanya Admin
            </a>
          </div>
        </div>
      </section>
    );
  }

  if (selectedService && isRanapService(selectedService)) {
    return (
      <section className="page-screen tariff-page">
        <div className="page-width">
          <div className="tariff-topbar">
            <button className="booking-back" onClick={() => setSelectedServiceId(null)}>
              <ArrowLeft size={16} /> Kembali ke 24 layanan
            </button>
          </div>

          <div className="page-title-row page-title-simple">
            <div>
              <span className="section-kicker">Info Tarif · Layanan {String(selectedService.id).padStart(2, '0')}</span>
              <h1>Jaga Pasien RS <em>Ranap</em></h1>
              <p>Jasa Pendampingan Ranap (Caregiver). Pilih wilayah untuk melihat pricelist dan file PDF sesuai kota.</p>
            </div>
          </div>

          <div className="tariff-region-box">
            <div className="tariff-region-head">
              <MapPin size={17} />
              <strong>Pilih Wilayah (7 Area)</strong>
            </div>
            <div className="tariff-region-tabs" role="tablist" aria-label="Pilih wilayah pricelist ranap">
              {ranapRegions.map((region) => (
                <button
                  key={region.id}
                  type="button"
                  role="tab"
                  aria-selected={region.id === selectedRanapRegion.id}
                  className={region.id === selectedRanapRegion.id ? 'active' : ''}
                  onClick={() => handleSelectRegion(region.id)}
                >
                  {region.label}
                </button>
              ))}
            </div>
          </div>

          <div className="tariff-pdf-bar">
            <div className="tariff-pdf-info">
              <FileText size={20} />
              <div>
                <strong>Dampingcare {selectedRanapRegion.title}</strong>
                <span>File PDF Pricelist Jaga Pasien RS Ranap (8 halaman)</span>
              </div>
            </div>
            <div className="tariff-pdf-actions">
              <button
                type="button"
                className="quiet-button"
                onClick={() => setShowPdfPreview((prev) => !prev)}
              >
                <FileText size={15} /> {showPdfPreview ? 'Tutup Preview' : 'Preview PDF'}
              </button>
              <a
                className="quiet-button"
                href={selectedRanapRegion.pdfUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                <ExternalLink size={15} /> Buka PDF
              </a>
              <a
                className="primary-button"
                href={selectedRanapRegion.pdfUrl}
                download={selectedRanapRegion.pdfFileName}
              >
                <Download size={15} /> Unduh PDF
              </a>
            </div>
          </div>

          {showPdfPreview && (
            <div className="tariff-pdf-preview">
              <iframe
                title={`PDF Pricelist Jaga Pasien RS Ranap ${selectedRanapRegion.title}`}
                src={selectedRanapRegion.pdfUrl}
              />
            </div>
          )}

          <div className="tariff-disclaimer">
            <Info size={16} />
            <span>Seluruh tarif belum termasuk transportasi dan uang makan.</span>
          </div>

          <div className="tariff-age-tabs" role="tablist" aria-label="Filter paket perawatan ranap">
            <button
              type="button"
              className={ranapTierId === 'all' ? 'active' : ''}
              onClick={() => setRanapTierId('all')}
            >
              Semua Paket
            </button>
            {ranapCareTiers.map((tier) => (
              <button
                key={tier.id}
                type="button"
                className={ranapTierId === tier.id ? 'active' : ''}
                onClick={() => setRanapTierId(tier.id)}
              >
                {tier.name}
              </button>
            ))}
          </div>

          <div className="tariff-groups-grid">
            {visibleRanapTiers.map((tier) => (
              <div className="tariff-group-card" key={tier.id}>
                <div className="tariff-group-head">
                  <div>
                    <span className="section-kicker">Wilayah: {selectedRanapRegion.title}</span>
                    <h2>{tier.name}</h2>
                    <small>{tier.subtitle}</small>
                  </div>
                </div>
                <div className="tariff-table-wrap">
                  <table className="tariff-table">
                    <thead>
                      <tr>
                        <th>Durasi</th>
                        <th>Tarif</th>
                      </tr>
                    </thead>
                    <tbody>
                      {tier.rows.map((row) => (
                        <tr key={row.duration}>
                          <td>{row.duration}</td>
                          <td className="tariff-price">{row.price}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                <p className="tariff-group-note">{tier.note}</p>
              </div>
            ))}
          </div>

          <div className="tariff-info-grid">
            <div className="tariff-info-card">
              <span className="section-kicker">Hourly</span>
              <h3>Tarif Per Jam</h3>
              <ul>
                {ranapHourlyRates.map(([label, price]) => (
                  <li key={label}>
                    <strong>{label}</strong>
                    <span className="tariff-highlight-price">{price}</span>
                  </li>
                ))}
              </ul>
              <p className="tariff-group-note">Belum termasuk tarif transportasi dan uang makan.</p>
            </div>
            <div className="tariff-info-card">
              <span className="section-kicker">Weekly · 6 hari menginap</span>
              <h3>Paket Mingguan</h3>
              <ul>
                {ranapWeeklyRates.map(([label, price]) => (
                  <li key={label}>
                    <strong>{label}</strong>
                    <span className="tariff-highlight-price">{price}</span>
                  </li>
                ))}
              </ul>
              <p className="tariff-group-note">Belum termasuk tarif transportasi dan uang makan.</p>
            </div>
          </div>

          <div className="tariff-info-grid">
            <div className="tariff-info-card">
              <span className="section-kicker">Ketentuan</span>
              <h3>Ketentuan Booking</h3>
              <ul>
                {ranapBookingTerms.map(([title, desc]) => (
                  <li key={title}>
                    <strong>{title}</strong>
                    <span>{desc}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="tariff-info-card">
              <span className="section-kicker">Dadakan?</span>
              <h3>Hubungi kami lewat:</h3>
              <ul>
                <li>
                  <strong>WA Admin</strong>
                  <span className="tariff-highlight-price">0896-7287-4600</span>
                </li>
                <li>
                  <strong>WA admin belum dibalas?</strong>
                  <span>Bisa ke grup WA di dampingcare.web.id</span>
                </li>
                <li>
                  <strong>Sosmed</strong>
                  <span className="tariff-highlight-price">{selectedRanapRegion.handle}</span>
                </li>
              </ul>
            </div>
          </div>

          <div className="tariff-bottom-cta">
            <div>
              <strong>Butuh konfirmasi tarif atau jadwal dadakan?</strong>
              <span>Seluruh tarif belum termasuk transportasi dan uang makan. Tersedia opsi Deal To Pay untuk kebutuhan di luar price list ini.</span>
            </div>
            <a
              className="primary-button"
              href={waLink(`Halo kak admin, saya mau tanya Info Tarif Jaga Pasien RS Ranap untuk wilayah ${selectedRanapRegion.title}.`)}
              target="_blank"
              rel="noopener noreferrer"
            >
              <MessageCircle size={16} /> Tanya Admin
            </a>
          </div>
        </div>
      </section>
    );
  }

  if (selectedService && isBabyChildService(selectedService)) {
    const extras = babyChildExtras(selectedRegion.locationText);
    return (
      <section className="page-screen tariff-page">
        <div className="page-width">
          <div className="tariff-topbar">
            <button className="booking-back" onClick={() => setSelectedServiceId(null)}>
              <ArrowLeft size={16} /> Kembali ke 24 layanan
            </button>
          </div>

          <div className="page-title-row page-title-simple">
            <div>
              <span className="section-kicker">Info Tarif · Layanan {String(selectedService.id).padStart(2, '0')}</span>
              <h1>Jaga Bayi/Anak <em>Per Jam/Daily</em></h1>
              <p>Layanan pendampingan Indoor &amp; Outdoor. Pilih wilayah untuk melihat pricelist dan file PDF sesuai kota.</p>
            </div>
          </div>

          <div className="tariff-region-box">
            <div className="tariff-region-head">
              <MapPin size={17} />
              <strong>Pilih Wilayah (7 Area)</strong>
            </div>
            <div className="tariff-region-tabs" role="tablist" aria-label="Pilih wilayah pricelist">
              {babyChildRegions.map((region) => (
                <button
                  key={region.id}
                  type="button"
                  role="tab"
                  aria-selected={region.id === selectedRegion.id}
                  className={region.id === selectedRegion.id ? 'active' : ''}
                  onClick={() => handleSelectRegion(region.id)}
                >
                  {region.label}
                </button>
              ))}
            </div>
          </div>

          <div className="tariff-pdf-bar">
            <div className="tariff-pdf-info">
              <FileText size={20} />
              <div>
                <strong>Dampingcare {selectedRegion.title}</strong>
                <span>File PDF Pricelist Jaga Bayi &amp; Anak (10 halaman)</span>
              </div>
            </div>
            <div className="tariff-pdf-actions">
              <button
                type="button"
                className="quiet-button"
                onClick={() => setShowPdfPreview((prev) => !prev)}
              >
                <FileText size={15} /> {showPdfPreview ? 'Tutup Preview' : 'Preview PDF'}
              </button>
              <a
                className="quiet-button"
                href={selectedRegion.pdfUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                <ExternalLink size={15} /> Buka PDF
              </a>
              <a
                className="primary-button"
                href={selectedRegion.pdfUrl}
                download={selectedRegion.pdfFileName}
              >
                <Download size={15} /> Unduh PDF
              </a>
            </div>
          </div>

          {showPdfPreview && (
            <div className="tariff-pdf-preview">
              <iframe
                title={`PDF Pricelist Jaga Bayi & Anak ${selectedRegion.title}`}
                src={selectedRegion.pdfUrl}
              />
            </div>
          )}

          <div className="tariff-disclaimer">
            <Info size={16} />
            <span>Seluruh tarif belum termasuk uang makan pendamping dan transportasi.</span>
          </div>

          <div className="tariff-age-tabs" role="tablist" aria-label="Filter kelompok usia">
            <button
              type="button"
              className={ageGroupId === 'all' ? 'active' : ''}
              onClick={() => setAgeGroupId('all')}
            >
              Semua Usia
            </button>
            {babyChildAgeGroups.map((group) => (
              <button
                key={group.id}
                type="button"
                className={ageGroupId === group.id ? 'active' : ''}
                onClick={() => setAgeGroupId(group.id)}
              >
                {group.name}
              </button>
            ))}
          </div>

          <div className="tariff-groups-grid">
            {visibleAgeGroups.map((group) => (
              <div className="tariff-group-card" key={group.id}>
                <div className="tariff-group-head">
                  <div>
                    <span className="section-kicker">Wilayah: {selectedRegion.title}</span>
                    <h2>{group.name}</h2>
                    <small>{group.ageRange}</small>
                  </div>
                </div>
                <div className="tariff-table-wrap">
                  <table className="tariff-table">
                    <thead>
                      <tr>
                        <th>Durasi</th>
                        <th>Indoor</th>
                        <th>Outdoor</th>
                      </tr>
                    </thead>
                    <tbody>
                      {group.rows.map((row) => (
                        <tr key={row.duration}>
                          <td>{row.duration}</td>
                          <td className="tariff-price">{row.indoor}</td>
                          <td className={row.outdoor === 'Tidak tersedia' ? 'tariff-na' : 'tariff-price'}>
                            {row.outdoor}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                <p className="tariff-group-note">{group.note}</p>
              </div>
            ))}
          </div>

          <div className="tariff-info-grid">
            <div className="tariff-info-card">
              <span className="section-kicker">Paket Layanan</span>
              <h3>Pilihan durasi pendampingan</h3>
              <ul>
                {babyChildPackages.map(([title, desc]) => (
                  <li key={title}>
                    <strong>{title}</strong>
                    <span>{desc}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="tariff-info-card">
              <span className="section-kicker">Biaya Tambahan</span>
              <h3>Ketentuan wilayah {selectedRegion.label}</h3>
              <ul>
                {extras.map(([title, desc]) => (
                  <li key={title}>
                    <strong>{title}</strong>
                    <span>{desc}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="tariff-bottom-cta">
            <div>
              <strong>Butuh konfirmasi tarif atau jadwal?</strong>
              <span>Tarif merupakan rancangan awal dan dapat disesuaikan dengan kebutuhan layanan. Seluruh tarif belum termasuk uang makan dan transportasi.</span>
            </div>
            <a
              className="primary-button"
              href={waLink(`Halo kak admin, saya mau tanya Info Tarif Jaga Bayi/Anak Per Jam/Daily untuk wilayah ${selectedRegion.title}.`)}
              target="_blank"
              rel="noopener noreferrer"
            >
              <MessageCircle size={16} /> Tanya Admin
            </a>
          </div>
        </div>
      </section>
    );
  }

  if (selectedService && isPersonalCareService(selectedService)) {
    return (
      <section className="page-screen tariff-page">
        <div className="page-width">
          <div className="tariff-topbar">
            <button className="booking-back" onClick={() => setSelectedServiceId(null)}>
              <ArrowLeft size={16} /> Kembali ke 24 layanan
            </button>
          </div>
          <div className="page-title-row page-title-simple">
            <div>
              <span className="section-kicker">Info Tarif · Layanan 23</span>
              <h1>Personal Care <em>&amp; Hygiene</em></h1>
              <p>Harga jasa sekali datang oleh tenaga dengan latar belakang Amd.Kep, Ners, dan Kebidanan. Transportasi belum termasuk.</p>
            </div>
          </div>
          <div className="price-table">
            <div className="price-header"><span>Sublayanan</span><span>Pasien</span><span>Non-pasien</span><span /></div>
            {hygieneServices.map((item) => (
              <div className="price-line" key={item.name}>
                <div><strong>{item.name}</strong><small>{item.description}</small></div>
                <span>{formatRupiah(item.patient)}</span>
                <span>{formatRupiah(item.nonPatient)}</span>
                <span />
              </div>
            ))}
          </div>
          <div className="tariff-bottom-cta">
            <div>
              <strong>Semua harga adalah harga jasa sekali datang.</strong>
              <span>Transportasi belum termasuk dan ketersediaan crew dikonfirmasi admin.</span>
            </div>
            <a
              className="primary-button"
              href={waLink(
                initialRegionId
                  ? `Halo kak admin, saya mau tanya Info Tarif Personal Care & Hygiene untuk wilayah ${selectedRanapRegion.title}.`
                  : 'Halo kak admin, saya mau tanya Info Tarif Personal Care & Hygiene.',
              )}
              target="_blank"
              rel="noopener noreferrer"
            >
              <MessageCircle size={16} /> Tanya Admin
            </a>
          </div>
        </div>
      </section>
    );
  }

  if (selectedService) {
    return (
      <section className="page-screen tariff-page">
        <div className="page-width">
          <div className="tariff-topbar">
            <button className="booking-back" onClick={() => setSelectedServiceId(null)}>
              <ArrowLeft size={16} /> Kembali ke 24 layanan
            </button>
          </div>
          <div className="tariff-empty-card">
            <span className="section-kicker">Info Tarif · Layanan {String(selectedService.id).padStart(2, '0')}</span>
            <h1>{selectedService.name}</h1>
            <p>{selectedService.description}</p>
            <div className="tariff-empty-notice">
              <ShieldCheck size={18} />
              <span>Pricelist layanan ini belum diunggah dan akan segera diperbarui. Untuk estimasi biaya sesuai lokasi, durasi, dan kebutuhan, silakan tanyakan langsung kepada Admin Utama.</span>
            </div>
            <div className="tariff-empty-actions">
              <a
                className="primary-button"
                href={waLink(
                  initialRegionId
                    ? `Halo kak admin, saya mau tanya Info Tarif untuk layanan ${selectedService.name} wilayah ${selectedRanapRegion.title}.`
                    : `Halo kak admin, saya mau tanya Info Tarif untuk layanan ${selectedService.name}.`,
                )}
                target="_blank"
                rel="noopener noreferrer"
              >
                <MessageCircle size={16} /> Tanya Tarif via WhatsApp
              </a>
              <button className="quiet-button" onClick={() => setSelectedServiceId(null)}>
                Lihat 24 layanan lain
              </button>
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="page-screen tariff-page">
      <div className="page-width">
        <div className="tariff-topbar">
          <button className="booking-back" onClick={onBackHome}>
            <ArrowLeft size={16} /> Kembali ke beranda
          </button>
        </div>

        <div className="page-title-row page-title-simple">
          <div>
            <span className="section-kicker">
              {initialRegionId ? `Info Tarif · Wilayah ${selectedRanapRegion.title}` : 'Info Tarif'}
            </span>
            <h1>Pilih dari <em>24 layanan</em></h1>
            <p>Ketuk layanan di bawah untuk melihat rincian pricelist yang tersedia. Tarif Jaga Pasien RS Ranap, Rawat Jalan &amp; Kontrol, dan Jaga Bayi/Anak Per Jam/Daily sudah tersedia untuk 7 wilayah.</p>
          </div>
        </div>

        <div className="tariff-region-box">
          <div className="tariff-region-head">
            <MapPin size={17} />
            <strong>Wilayah Tarif ({selectedRanapRegion.title})</strong>
          </div>
          <div className="tariff-region-tabs" role="tablist" aria-label="Pilih kota info tarif">
            {ranapRegions.map((region) => (
              <button
                key={region.id}
                type="button"
                role="tab"
                aria-selected={region.id === selectedRanapRegion.id}
                className={region.id === selectedRanapRegion.id ? 'active' : ''}
                onClick={() => handleSelectRegion(region.id)}
              >
                {region.label}
              </button>
            ))}
          </div>
        </div>

        <div className="tariff-toolbar">
          <label className="search-input">
            <Search size={17} />
            <input
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Cari dari 24 layanan..."
            />
          </label>
        </div>

        <div className="tariff-services-grid">
          {filteredServices.map((service) => {
            const isRanap = isRanapService(service);
            const isRajal = isRajalService(service);
            const isBabyChild = isBabyChildService(service);
            const isPersonal = isPersonalCareService(service);
            const isFeatured = isRanap || isRajal || isBabyChild;
            const hasPriceList = isFeatured || isPersonal;
            return (
              <button
                type="button"
                key={service.id}
                className={`tariff-service-card ${isFeatured ? 'is-featured' : ''} ${hasPriceList ? 'has-pricelist' : ''}`}
                onClick={() => handleSelectService(service)}
              >
                <div className="tariff-service-top">
                  <span className="card-number">{String(service.id).padStart(2, '0')}</span>
                  <span className={`tariff-status ${hasPriceList ? 'available' : ''}`}>
                    {isFeatured ? (initialRegionId ? selectedRanapRegion.label : '7 Wilayah') : isPersonal ? 'Tersedia' : 'Tanya Admin'}
                  </span>
                </div>
                <strong>{service.name}</strong>
                {isRanap && (
                  <span className="tariff-service-alias">Pricelist Jaga Pasien RS Ranap</span>
                )}
                {isRajal && (
                  <span className="tariff-service-alias">Pricelist Pendampingan Rajal &amp; Kontrol</span>
                )}
                {isBabyChild && (
                  <span className="tariff-service-alias">Pricelist Jaga Bayi/Anak Per Jam/Daily</span>
                )}
                <small>{service.category}</small>
                <span className="tariff-service-cta">
                  {hasPriceList ? 'Lihat pricelist' : 'Info tarif'} <ArrowRight size={14} />
                </span>
              </button>
            );
          })}
        </div>

        {filteredServices.length === 0 && (
          <div className="tariff-empty-search">
            <p>Tidak ada layanan yang cocok dengan pencarian &ldquo;{search}&rdquo;.</p>
            <button className="quiet-button" onClick={() => setSearch('')}>Tampilkan semua 24 layanan</button>
          </div>
        )}
      </div>
    </section>
  );
}
