import { useEffect, useMemo, useState, type FormEvent, type ReactNode } from 'react';
import {
  ArrowDown, ArrowRight, Baby, Bell, BookOpen, Calendar, Check, ChevronDown, ChevronLeft, FileText, Instagram, LayoutGrid, MessageCircle,
  ChevronRight, CircleHelp, Clock3, HeartHandshake, Home, Info, MapPin, Menu,
  Navigation, Phone, Plus, Search, Send, ShieldCheck, ShoppingBag, Sparkles,
  Stethoscope, Truck, UserRound, Users, X, type LucideIcon,
} from 'lucide-react';
import { commonTerms, faqs, guideTerms, hygieneServices, services, type IconName, type Service } from '@/data/services';
import { BookingFlow } from '@/BookingFlow';
import { InfoTarifPage } from '@/InfoTarifPage';

type CartItem = { key: string; serviceId: number; name: string; options: string; note: string; price: number | null; quantity: number };
type AddDraft = { service: Service; duration: string; subservice: string; clientType: 'Pasien' | 'Non-pasien'; note: string };

const logoAsset = '/cropped_circle_image_(1).webp';
const whatsappNumber = '6289672874600';
const iconMap: Record<IconName, LucideIcon> = { stethoscope: Stethoscope, shield: ShieldCheck, navigation: Navigation, search: Search, heart: HeartHandshake, clock: Clock3, users: Users, baby: Baby, user: UserRound, home: Home, bell: Bell, truck: Truck, message: MessageCircle, info: Info };
const durations = ['4 jam', '12 jam', '1×24 jam', 'Beberapa hari', '1 minggu', 'Lainnya, sesuai kesepakatan'];
const catalogCategories = ['Semua', 'Pendampingan Pasien', 'Maternity Companion & Pendampingan Ibu Bersalin (SC/Normal)', 'Pendampingan Bayi/Anak/Lansia', 'Personal Care & Hygiene', 'JASTIP & ANJEM', 'Layanan Lainnya'];
const ucapanTeks = 'Terima kasih telah menggunakan layanan Dampingcare! ^^💗 Untuk menghubungi tim secara langsung, silakan menuju grup WhatsApp sesuai kota masing-masing tanpa perlu menunggu Admin Utama. Konfirmasi dan pembayaran tetap melalui Admin Utama dengan QRIS resmi Dampingcare. With love, Founder of Dampingcare ♡';
function matchesCatalogCategory(service: Service, category: string): boolean {
  if (category === 'Semua') return true;
  if (category === 'Pendampingan Pasien') return service.category === 'Pendampingan Rumah Sakit' || service.category === 'Pendampingan Pasien dan Keluarga';
  if (category === 'Maternity Companion & Pendampingan Ibu Bersalin (SC/Normal)') return service.category === category;
  if (category === 'Pendampingan Bayi/Anak/Lansia') return service.category === 'Pendampingan Bayi, Anak, dan Lansia';
  if (category === 'Personal Care & Hygiene') return service.category === 'Personal Care & Hygiene';
  if (category === 'JASTIP & ANJEM') return service.category === 'Jastip dan Bantuan Kebutuhan' || service.category === 'Transportasi, Anjem, dan Ambulans';
  return service.category === 'Pendampingan Online' || service.category === 'Bantuan Administrasi dan Informasi';
}

function formatPrice(value: number | null) { return value === null ? 'Harga dikonfirmasi admin' : `Rp${value.toLocaleString('id-ID')}`; }
function findPrice(name: string, type: 'Pasien' | 'Non-pasien') { const item = hygieneServices.find((entry) => entry.name === name); return item ? (type === 'Pasien' ? item.patient : item.nonPatient) : null; }
function getStoredCart(): CartItem[] { try { return JSON.parse(localStorage.getItem('dampingcare-cart') || '[]') as CartItem[]; } catch { return []; } }

type PageKey = 'home' | 'catalog' | 'personal' | 'combo' | 'crew' | 'guide' | 'contact' | 'tariff';

const pagePaths: Record<PageKey, string> = {
  home: '/',
  catalog: '/katalog',
  personal: '/personal-care',
  combo: '/paket-kombinasi',
  crew: '/crew',
  guide: '/panduan',
  contact: '/sosmed&kontak',
  tariff: '/info-tarif',
};

const pageAliases: Record<string, PageKey> = {
  home: 'home',
  beranda: 'home',
  catalog: 'catalog',
  katalog: 'catalog',
  'katalog-layanan': 'catalog',
  personal: 'personal',
  'personal-care': 'personal',
  combo: 'combo',
  'paket-kombinasi': 'combo',
  crew: 'crew',
  'ketersediaan-crew': 'crew',
  guide: 'guide',
  panduan: 'guide',
  'cara-order': 'guide',
  faq: 'guide',
  contact: 'contact',
  kontak: 'contact',
  'sosmed&kontak': 'contact',
  'sosmed-kontak': 'contact',
  tariff: 'tariff',
  'info-tarif': 'tariff',
  tarif: 'tariff',
  pricelist: 'tariff',
};

const pageTitles: Record<PageKey, string> = {
  home: 'Dampingcare — Jasa Pendamping Pasien, Personal Care & Bantuan Kebutuhan',
  catalog: 'Katalog Layanan — Dampingcare',
  personal: 'Personal Care & Hygiene — Dampingcare',
  combo: 'Paket Kombinasi — Dampingcare',
  crew: 'Ketersediaan Crew — Dampingcare',
  guide: 'Cara Order, Panduan & FAQ — Dampingcare',
  contact: 'Sosmed & Kontak — Dampingcare',
  tariff: 'Info Tarif — Dampingcare',
};

function slugify(text: string): string {
  return text.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
}

function servicePath(service: Service): string {
  return `/katalog/${service.id}-${slugify(service.name)}`;
}

function normalizePageKey(value: string): PageKey {
  const cleaned = value.trim().toLowerCase().replace(/^\/+|\/+$/g, '');
  return pageAliases[cleaned] ?? 'home';
}

const validTariffRegions = ['solo', 'karanganyar', 'sukoharjo', 'boyolali', 'sragen', 'klaten', 'jogja'] as const;

function normalizeTariffRegion(value: string | null | undefined): string | null {
  if (!value) return null;
  const cleaned = value.trim().toLowerCase().replace(/^\/+|\/+$/g, '');
  return (validTariffRegions as readonly string[]).includes(cleaned) ? cleaned : null;
}

function resolveRoute(pathname: string, search = ''): { page: PageKey; detail: Service | null; region: string | null } {
  let decoded = pathname;
  try {
    decoded = decodeURIComponent(pathname);
  } catch {
    decoded = pathname;
  }
  const trimmed = decoded.replace(/\/+$/, '') || '/';
  const lower = trimmed.toLowerCase();

  if (lower.startsWith('/katalog/')) {
    const segment = lower.slice('/katalog/'.length);
    const id = parseInt(segment, 10);
    const matched = Number.isFinite(id)
      ? services.find((service) => service.id === id)
      : services.find((service) => slugify(service.name) === segment);
    if (matched) return { page: 'catalog', detail: matched, region: null };
    return { page: 'catalog', detail: null, region: null };
  }

  if (lower.startsWith('/info-tarif/')) {
    const segment = lower.slice('/info-tarif/'.length);
    const region = normalizeTariffRegion(segment);
    return { page: 'tariff', detail: null, region };
  }

  if (lower === '/') return { page: 'home', detail: null, region: null };
  const page = normalizePageKey(lower);
  if (page === 'tariff') {
    const params = new URLSearchParams(search);
    return { page, detail: null, region: normalizeTariffRegion(params.get('kota')) };
  }
  return { page, detail: null, region: null };
}

function App() {
  const initialRoute = useMemo(() => resolveRoute(window.location.pathname, window.location.search), []);
  const [cart, setCart] = useState<CartItem[]>(getStoredCart);
  const [cartOpen, setCartOpen] = useState(false);
  const [addDraft, setAddDraft] = useState<AddDraft | null>(null);
  const [detail, setDetail] = useState<Service | null>(initialRoute.detail);
  const [tariffRegion, setTariffRegion] = useState<string | null>(initialRoute.region);
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('Semua');
  const [sort, setSort] = useState('Urutan awal');
  const [mobileOpen, setMobileOpen] = useState(false);
  const [confirmUrl, setConfirmUrl] = useState('');
  const [page, setPage] = useState<PageKey>(initialRoute.page);

  useEffect(() => { localStorage.setItem('dampingcare-cart', JSON.stringify(cart)); }, [cart]);
  useEffect(() => {
    const onGoCatalog = () => go('catalog');
    window.addEventListener('dampingcare:go-catalog', onGoCatalog);
    return () => window.removeEventListener('dampingcare:go-catalog', onGoCatalog);
  }, []);
  useEffect(() => {
    const onPopState = () => {
      const resolved = resolveRoute(window.location.pathname, window.location.search);
      setPage(resolved.page);
      setDetail(resolved.detail);
      setTariffRegion(resolved.region);
      setMobileOpen(false);
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);
  useEffect(() => {
    if (detail) {
      document.title = `${detail.name} — Dampingcare`;
    } else if (page === 'tariff' && tariffRegion) {
      const cityLabel = tariffRegion.charAt(0).toUpperCase() + tariffRegion.slice(1);
      document.title = `Info Tarif ${cityLabel} — Dampingcare`;
    } else {
      document.title = pageTitles[page];
    }
  }, [detail, page, tariffRegion]);
  const visibleServices = useMemo(() => {
    const result = services.filter((service) => matchesCatalogCategory(service, category) && `${service.name} ${service.short} ${service.category}`.toLowerCase().includes(search.toLowerCase()));
    return [...result].sort((a, b) => sort === 'A sampai Z' ? a.name.localeCompare(b.name) : sort === 'Harga termurah' ? (a.priceFrom ?? Infinity) - (b.priceFrom ?? Infinity) : a.id - b.id);
  }, [category, search, sort]);
  const cartCount = cart.reduce((total, item) => total + item.quantity, 0);
  const subtotal = cart.reduce((total, item) => total + (item.price || 0) * item.quantity, 0);

  const addToCart = (draft: AddDraft) => {
    const options = [draft.duration, draft.subservice && `${draft.clientType}: ${draft.subservice}`, draft.clientType !== 'Pasien' && draft.service.category === 'Personal Care & Hygiene' ? draft.clientType : ''].filter(Boolean).join(' · ');
    const price = draft.subservice ? findPrice(draft.subservice, draft.clientType) : null;
    const key = `${draft.service.id}-${draft.subservice || 'service'}-${draft.clientType}-${draft.duration}`;
    setCart((current) => { const existing = current.find((item) => item.key === key); return existing ? current.map((item) => item.key === key ? { ...item, quantity: item.quantity + 1 } : item) : [...current, { key, serviceId: draft.service.id, name: draft.subservice ? `${draft.service.name} — ${draft.subservice}` : draft.service.name, options: options || 'Sesuai kesepakatan', note: draft.note, price, quantity: 1 }]; });
    setAddDraft(null); setCartOpen(true);
  };
  const updateQty = (key: string, amount: number) => setCart((current) => current.map((item) => item.key === key ? { ...item, quantity: Math.max(1, item.quantity + amount) } : item));
  const removeItem = (key: string) => setCart((current) => current.filter((item) => item.key !== key));
  const clearCart = () => setCart([]);
  const openWhatsApp = (url: string) => { setConfirmUrl(url); window.open(url, '_blank', 'noopener,noreferrer'); };
  const go = (nextPage: string) => {
    const targetPage = normalizePageKey(nextPage);
    const nextPath = pagePaths[targetPage];
    if (window.location.pathname !== nextPath) window.history.pushState(null, '', nextPath);
    setDetail(null);
    if (targetPage === 'tariff') setTariffRegion(null);
    setMobileOpen(false);
    setPage(targetPage);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };
  const openTariff = (regionId?: string) => {
    const normalized = normalizeTariffRegion(regionId);
    const nextPath = normalized ? `/info-tarif/${normalized}` : '/info-tarif';
    if (window.location.pathname !== nextPath) window.history.pushState(null, '', nextPath);
    setDetail(null);
    setTariffRegion(normalized);
    setMobileOpen(false);
    setPage('tariff');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };
  const handleTariffRegionChange = (regionId: string) => {
    const normalized = normalizeTariffRegion(regionId);
    setTariffRegion(normalized);
    const nextPath = normalized ? `/info-tarif/${normalized}` : '/info-tarif';
    if (window.location.pathname !== nextPath) window.history.replaceState(null, '', nextPath);
  };
  const openDetail = (service: Service) => {
    const nextPath = servicePath(service);
    if (window.location.pathname !== nextPath) window.history.pushState(null, '', nextPath);
    setDetail(service);
    setMobileOpen(false);
    setPage('catalog');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return <div className="storefront">
    <Header mobileOpen={mobileOpen} setMobileOpen={setMobileOpen} go={go} cartCount={cartCount} onCart={() => setCartOpen(true)} />
    {detail ? <DetailView service={detail} onBack={() => go('catalog')} onAsk={(service) => openWhatsApp(whatsappLink(service.name))} /> : <>
      {page === 'home' && <HomePage go={go} onTariff={openTariff} />}
      {page === 'catalog' && <CatalogPage visibleServices={visibleServices} search={search} setSearch={setSearch} category={category} setCategory={setCategory} sort={sort} setSort={setSort} onDetail={openDetail} onAdd={setAddDraft} onCart={() => setCartOpen(true)} />}
      {page === 'personal' && <PersonalPage onAdd={(service, subservice, clientType) => setAddDraft({ service, subservice, clientType, duration: '', note: '' })} onCombo={() => go('combo')} />}
      {page === 'combo' && <ComboPage onAdd={(drafts) => drafts.forEach(addToCart)} />}
      {page === 'crew' && <CrewPage onContact={() => go('contact')} />}
      {page === 'guide' && <GuidePage />}
      {page === 'contact' && <ContactPage go={go} />}
      {page === 'tariff' && <InfoTarifPage onBackHome={() => go('home')} initialRegionId={tariffRegion} onRegionChange={handleTariffRegionChange} />}
    </>}
    <MarqueeMessage />
    <NoLoginNotice />
    <Mascot />
    <BottomNav page={page} go={go} cartCount={cartCount} onCart={() => setCartOpen(true)} />
    <button className="floating-cart" onClick={() => setCartOpen(true)} aria-label="Buka keranjang"><ShoppingBag size={21} /><span>Keranjang</span>{cartCount > 0 && <b>{cartCount}</b>}</button>
    {addDraft && <AddToOrderSheet draft={addDraft} setDraft={setAddDraft} onConfirm={addToCart} />}
    {cartOpen && <BookingFlow cart={cart} subtotal={subtotal} updateQty={updateQty} removeItem={removeItem} clearCart={clearCart} onClose={() => setCartOpen(false)} onSent={openWhatsApp} />}
    {confirmUrl && <ConfirmModal url={confirmUrl} onClose={() => setConfirmUrl('')} />}
  </div>;
}

function Header({ mobileOpen, setMobileOpen, go, cartCount, onCart }: { mobileOpen: boolean; setMobileOpen: (value: boolean) => void; go: (anchor: string) => void; cartCount: number; onCart: () => void }) { return <header className="store-header"><div className="page-width header-row"><button className="brand-button" onClick={() => go('home')}><img src={logoAsset} alt="Logo Dampingcare" /><span><strong>Dampingcare</strong><small>Jasa Pendampingan Pasien, Caregiver, dan Non-Pasien di Solo Raya & Yogyakarta</small></span></button><nav className={mobileOpen ? 'mobile-open' : ''}><button className="header-cart" onClick={onCart}><ShoppingBag size={16} /> Keranjang {cartCount > 0 && <b>{cartCount}</b>}</button></nav><button className="menu-toggle" onClick={() => setMobileOpen(!mobileOpen)} aria-label="Menu">{mobileOpen ? <X /> : <Menu />}</button></div></header>; }
const whatsappGroups = [
  { name: 'Grup Dampingcare Solo', link: 'https://chat.whatsapp.com/ETlPtzarcFgI1i24HuMw23?s=cl&p=a&iam=2' },
  { name: 'Grup Dampingcare Karanganyar', link: 'https://chat.whatsapp.com/LjdkM7nGri12VdqG33fMz4?s=cl&p=a&iam=2' },
  { name: 'Grup Dampingcare Klaten', link: 'https://chat.whatsapp.com/L31nUkyalna5O1oOEb7wB1?s=cl&p=a&iam=2' },
  { name: 'Grup Dampingcare Sragen', link: 'https://chat.whatsapp.com/GX3JJX4RYsUEVJx7mBbDPr?s=cl&p=a&iam=2' },
  { name: 'Grup Dampingcare Sukoharjo', link: 'https://chat.whatsapp.com/KMbb4wakzNFGQKLmrhg0BE?s=cl&p=a&iam=2' },
  { name: 'Grup Dampingcare Boyolali', link: 'https://chat.whatsapp.com/KKkXazZpf0T4ejHleBQAnQ?s=cl&p=a&iam=2' },
  { name: 'Grup Dampingcare Jogja', link: 'https://chat.whatsapp.com/EPEOvYs7vyRCM3MWAklQSI?s=cl&p=a&iam=2' },
];
const cityTeams = [
  { city: 'Solo', group: whatsappGroups[0].link },
  { city: 'Karanganyar', group: whatsappGroups[1].link },
  { city: 'Sukoharjo', group: whatsappGroups[4].link },
  { city: 'Boyolali', group: whatsappGroups[5].link },
  { city: 'Sragen', group: whatsappGroups[3].link },
  { city: 'Klaten', group: whatsappGroups[2].link },
  { city: 'Jogja', group: whatsappGroups[6].link },
];
function WhatsAppSection({ onTariff }: { onTariff: (regionId?: string) => void }) {
  return <div className="wa-section">
    <div className="wa-admin-grid">
      <a className="wa-admin-btn wa-admin-one" href="https://wa.me/6289672874600" target="_blank" rel="noopener noreferrer" aria-label="Buka chat WhatsApp Admin 1 Utama Dampingcare">
        <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden="true"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51l-.57-.01c-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.89-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
        <span className="wa-admin-copy">
          <em className="wa-admin-label">Admin 1</em>
          <strong>0896 7287 4600</strong>
          <span>WhatsApp Admin Utama (langsung klik saja)</span>
        </span>
      </a>
      <div className="wa-admin-btn wa-admin-two is-off" role="status" aria-disabled="true" aria-label="WhatsApp Admin 2 Dampingcare sedang OFF">
        <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden="true"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51l-.57-.01c-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.89-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
        <span className="wa-admin-copy">
          <em className="wa-admin-label">Admin 2 <b className="wa-admin-off">OFF</b></em>
          <strong>085806096019</strong>
          <span>Belum aktif / sementara OFF</span>
        </span>
      </div>
    </div>
    <p className="wa-admin-notice">Apabila Admin Utama belum membalas, bisa ke Grup WA sesuai kota ya! Isi pemesanan bisa dikirim ke grup sesuai kota yang dituju, bisa scroll ke bawah ya!</p>
    <CityTeamsBar onTariff={onTariff} />
    <div className="wa-group-head">
      <span className="section-kicker">Grup WhatsApp Dampingcare</span>
      <h3>Grup Pendampingan Pasien & Non-Pasien</h3>
      <p>Pilih dan bergabunglah dengan grup WhatsApp Dampingcare sesuai wilayah untuk mendapatkan informasi seputar pendampingan pasien dan non-pasien serta booking melalui grup WhatsApp jika Admin Utama belum membalas.</p>
    </div>
    <div className="wa-terms">
      <Info size={17} />
      <div>
        <strong>Ketentuan Bergabung Grup</strong>
        <p>Mohon untuk memberikan respons atau memperkenalkan diri setelah bergabung ke grup. Anggota yang tidak memberikan respons dalam waktu 1 × 24 jam setelah bergabung akan dikeluarkan dari grup oleh admin.</p>
        <p>Terima kasih atas perhatian dan kerja samanya.</p>
      </div>
    </div>
    <div className="wa-group-grid">
      {whatsappGroups.map((group) => <a className="wa-group-btn" key={group.name} href={group.link} target="_blank" rel="noopener noreferrer" aria-label={`Buka grup ${group.name}`}>
        <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51l-.57-.01c-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.89-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
        <span>{group.name} (langsung klik saja)</span>
      </a>)}
    </div>
  </div>;
}
function HomePage({ go, onTariff }: { go: (page: string) => void; onTariff: (regionId?: string) => void }) { const cards = [{ page: 'catalog', icon: ShoppingBag, title: 'Katalog Layanan', text: '24 layanan pendampingan' }, { page: 'personal', icon: HeartHandshake, title: 'Personal Care', text: 'Harga jasa sekali datang' }, { page: 'combo', icon: Sparkles, title: 'Paket Kombinasi', text: 'Gabungkan beberapa layanan' }, { page: 'crew', icon: Users, title: 'Ketersediaan Crew', text: 'Konfirmasi tim Dampingcare' }, { page: 'guide', icon: BookOpen, title: 'Cara Order & FAQ', text: 'Panduan sebelum memesan' }, { page: 'contact', icon: MessageCircle, title: 'Sosmed & Kontak', text: 'Tanya kebutuhanmu' }]; return <main className="dashboard-home"><div className="page-width dashboard-width"><HomeSideCards onTariff={() => onTariff()} /><BookingQuickOptions /><WhatsAppSection onTariff={onTariff} /><div className="dashboard-heading"><div><span className="section-kicker">Menu Dampingcare</span></div><span className="dashboard-date">Pilih menu di bawah</span></div><div className="dashboard-grid">{cards.map(({ page, icon: Icon, title, text }) => <button className="dashboard-card" key={page} onClick={() => go(page)}><span className="dashboard-icon"><Icon size={23} /></span><span className="dashboard-card-copy"><strong>{title}</strong><small>{text}</small></span><ArrowRight size={17} /></button>)}</div><div className="dashboard-note"><ShieldCheck size={18} /><span><strong>Layanan non-medis</strong><small>Ketersediaan crew, area, transportasi, dan estimasi biaya dikonfirmasi admin.</small></span></div><div className="dashboard-coverage"><div className="coverage-heading"><MapPin size={18} /><div><span className="section-kicker">Jangkauan layanan</span><h3>Area yang kami cakup</h3></div></div><div className="coverage-list"><span>Solo / Surakarta</span><span>Karanganyar</span><span>Sukoharjo</span><span>Boyolali</span><span>Sragen</span><span>Klaten</span><span>Yogyakarta / DIY</span></div><small>Ketersediaan crew dikonfirmasi admin sesuai jadwal dan kebutuhan layanan.</small></div></div></main>; }

function BookingQuickOptions() {
  const options = [
    { title: 'Booking Jauh Hari', detail: 'Ajukan dari jauh-jauh hari', icon: Calendar, message: 'Halo kak admin, saya mau booking jauh-jauh hari, apakah bisa?' },
    { title: 'Booking H-1', detail: 'Booking untuk besok', icon: Clock3, message: 'Halo kak admin, saya booking h-1 apakah bisa?' },
    { title: 'Booking Hari H/Dadakan', detail: 'Booking di hari yang sama', icon: Bell, message: 'Halo kak admin, saya mau booking dadakan apakah bisa?' },
    { title: 'Booking For Gift', detail: 'Pesan layanan sebagai hadiah', icon: HeartHandshake, message: 'Halo kak admin, saya mau booking for gift, apakah bisa?' },
  ];

  return <div className="booking-quick-grid">
    {options.map(({ title, detail, icon: Icon, message }) => <a className="booking-quick-link" key={title} href={whatsappLink(message)} target="_blank" rel="noopener noreferrer">
      <span className="booking-quick-icon"><Icon size={19} /></span>
      <span className="booking-quick-copy"><strong>{title}</strong><small>{detail}</small></span>
      <ArrowRight size={16} />
    </a>)}
  </div>;
}

function NoLoginNotice() {
  const [closed, setClosed] = useState(() => sessionStorage.getItem('dampingcare-no-login-closed') === '1');
  useEffect(() => { sessionStorage.setItem('dampingcare-no-login-closed', closed ? '1' : '0'); }, [closed]);
  if (closed) return null;
  return <div className="no-login-pop" role="status">
    <span>Halo Web Ini Tanpa Login Ya^^ bisa langsung klik2 menuju ke WhatsApp atau WhatsApp Grup</span>
    <button onClick={() => setClosed(true)} aria-label="Tutup pengumuman"><X size={14} /></button>
  </div>;
}

function CityTeamsBar({ onTariff }: { onTariff: (regionId?: string) => void }) {
  const [menuCity, setMenuCity] = useState<string | null>(null);
  const active = cityTeams.find((entry) => entry.city === menuCity) || null;
  return <div className="city-teams-bar">
    <small className="city-teams-label">Team Dampingcare per kota:</small>
    <nav className="city-teams-nav">
      {cityTeams.map(({ city }) => <button className="city-team-chip" key={city} onClick={() => setMenuCity(city)}>{city} (klik langsung)</button>)}
    </nav>
    {active && <CityTeamMenu city={active.city} groupLink={active.group} onClose={() => setMenuCity(null)} onTariff={onTariff} />}
  </div>;
}

function CityTeamMenu({ city, groupLink, onClose, onTariff }: { city: string; groupLink: string; onClose: () => void; onTariff: (regionId?: string) => void }) {
  const [bookingOpen, setBookingOpen] = useState(false);
  return <div className="modal-backdrop" onMouseDown={(event) => event.target === event.currentTarget && onClose()}>
    <div className="city-team-menu">
      <div className="deal-modal-head">
        <div><span className="section-kicker">Dampingcare Team {city}</span><h2>Pilih aksi</h2></div>
        <button onClick={onClose} aria-label="Tutup"><X size={19} /></button>
      </div>
      <div className="city-team-actions">
        <a className="city-team-action" href={whatsappLink(`Halo kak Admin Utama, saya dari wilayah ${city} ingin bertanya tentang layanan Dampingcare.`)} target="_blank" rel="noopener noreferrer"><MessageCircle size={17} /> Chat Admin Utama</a>
        <a className="city-team-action" href={groupLink} target="_blank" rel="noopener noreferrer"><Users size={17} /> Grup WA Team {city}</a>
        <button className="city-team-action" onClick={() => setBookingOpen(true)}><Calendar size={17} /> Booking di {city}</button>
        <button type="button" className="city-team-action" onClick={() => { onClose(); onTariff(city.toLowerCase()); }}><Info size={17} /> Cek Tarif</button>
        <a className="city-team-action" href="#katalog" onClick={(event) => { event.preventDefault(); onClose(); window.dispatchEvent(new CustomEvent('dampingcare:go-catalog')); }}><ShoppingBag size={17} /> Cek Layanan (Katalog)</a>
      </div>
      <small className="city-team-note">Cek tarif mengarah ke Info Tarif wilayah {city}. Cek layanan mengarah ke bagian katalog.</small>
      {bookingOpen && <CityBookingModal city={city} onClose={() => setBookingOpen(false)} />}
    </div>
  </div>;
}

function CityBookingModal({ city, onClose }: { city: string; onClose: () => void }) {
  const [serviceName, setServiceName] = useState('');
  const [date, setDate] = useState('');
  const [time, setTime] = useState('');
  const [durationType, setDurationType] = useState('');
  const [hourCount, setHourCount] = useState('');
  const [liveInOption, setLiveInOption] = useState('');
  const [liveInCustom, setLiveInCustom] = useState('');
  const [weeklyOption, setWeeklyOption] = useState('');
  const durationTypes = [
    { key: 'Per jam', hint: 'Isi jumlah jam 1-24' },
    { key: 'Daily (harian)', hint: 'Isi jumlah jam 1-24 per hari' },
    { key: 'Live-in (menginap)', hint: 'Pilih malam saja atau 1x24/2x24/3x24 jam, atau isi sendiri' },
    { key: 'Weekly (mingguan)', hint: 'Pilih 6 hari / 7 hari / 2 minggu' },
  ];
  const dayLabel = date ? dayNames[new Date(`${date}T00:00:00`).getDay()] : '';
  const dateLabel = date ? `${dayLabel}, ${date}` : '-';
  const durationLabel = (() => {
    if (!durationType) return '-';
    if (durationType === 'Per jam' || durationType === 'Daily (harian)') return hourCount ? `${durationType}: ${hourCount} jam` : '-';
    if (durationType === 'Live-in (menginap)') {
      if (liveInOption === 'Selain itu, isi sendiri') return liveInCustom ? `${durationType}: ${liveInCustom}` : '-';
      return liveInOption ? `${durationType}: ${liveInOption}` : '-';
    }
    if (durationType === 'Weekly (mingguan)') return weeklyOption ? `${durationType}: ${weeklyOption}` : '-';
    return '-';
  })();
  const preview = `Halo kak admin, saya mau booking di Dampingcare Team ${city}.

Layanan: ${serviceName || '-'}
Tanggal: ${dateLabel}
Jam: ${time || '-'}
Durasi: ${durationLabel}

Mohon konfirmasi ketersediaan crew. Terima kasih.`;
  const canSubmit = Boolean(serviceName && date && time && durationType && (durationType === 'Per jam' || durationType === 'Daily (harian)' ? hourCount : durationType === 'Live-in (menginap)' ? (liveInOption === 'Selain itu, isi sendiri' ? liveInCustom : liveInOption) : weeklyOption));
  return <div className="modal-backdrop" onMouseDown={(event) => event.target === event.currentTarget && onClose()}>
    <div className="city-team-menu">
      <div className="deal-modal-head">
        <div><span className="section-kicker">Dampingcare Team {city}</span><h2>Booking di {city}</h2></div>
        <button onClick={onClose} aria-label="Tutup"><X size={19} /></button>
      </div>
      <form className="deal-form" onSubmit={(event) => { event.preventDefault(); window.open(whatsappLink(preview), '_blank', 'noopener,noreferrer'); }}>
        <label className="field"><span>Booking apa (layanan)</span>
          <select value={serviceName} onChange={(event) => setServiceName(event.target.value)} required>
            <option value="">Pilih layanan</option>
            {services.map((service) => <option key={service.id} value={service.name}>{service.name}</option>)}
          </select>
        </label>
        <label className="field"><span>Tanggal berapa (hari muncul otomatis)</span><input type="date" value={date} onChange={(event) => setDate(event.target.value)} required />{dayLabel && <small className="field-hint">Hari: <b>{dayLabel}</b></small>}</label>
        <label className="field"><span>Jam berapa</span><input type="time" value={time} onChange={(event) => setTime(event.target.value)} required /></label>
        <div className="field"><span>Durasi — centang salah satu</span>
          <div className="duration-checks">
            {durationTypes.map(({ key, hint }) => <label className="duration-check" key={key}>
              <span className="duration-check-head"><input type="radio" name="duration-type" checked={durationType === key} onChange={() => setDurationType(key)} />{key}</span>
              <small>{hint}</small>
              {durationType === key && (key === 'Per jam' || key === 'Daily (harian)') && <span className="duration-detail">
                <select value={hourCount} onChange={(event) => setHourCount(event.target.value)} required aria-label="Jumlah jam">
                  <option value="">Pilih jumlah jam</option>
                  {Array.from({ length: 24 }, (_, i) => `${i + 1}`).map((n) => <option key={n} value={n}>{n} jam</option>)}
                </select>
              </span>}
              {durationType === key && key === 'Live-in (menginap)' && <span className="duration-detail">
                <select value={liveInOption} onChange={(event) => setLiveInOption(event.target.value)} required aria-label="Opsi live-in">
                  <option value="">Pilih opsi</option>
                  <option value="Malam saja">Malam saja</option>
                  <option value="1x24 jam">1x24 jam</option>
                  <option value="2x24 jam">2x24 jam</option>
                  <option value="3x24 jam">3x24 jam</option>
                  <option value="Selain itu, isi sendiri">Selain itu, isi sendiri</option>
                </select>
                {liveInOption === 'Selain itu, isi sendiri' && <input value={liveInCustom} onChange={(event) => setLiveInCustom(event.target.value)} placeholder="Tulis durasi sendiri, contoh: 4 hari 3 malam" required />}
              </span>}
              {durationType === key && key === 'Weekly (mingguan)' && <span className="duration-detail">
                <select value={weeklyOption} onChange={(event) => setWeeklyOption(event.target.value)} required aria-label="Opsi weekly">
                  <option value="">Pilih opsi</option>
                  <option value="6 hari">6 hari</option>
                  <option value="7 hari">7 hari</option>
                  <option value="2 minggu">2 minggu</option>
                </select>
              </span>}
            </label>)}
          </div>
        </div>
        <div className="booking-preview">
          <strong>Preview pesan:</strong>
          <pre>{preview}</pre>
        </div>
        <button className="primary-button deal-submit" type="submit" disabled={!canSubmit}>Kirim ke Admin <Send size={15} /></button>
      </form>
    </div>
  </div>;
}

const dayNames = ['Min', 'Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab'];
const monthNames = ['Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni', 'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'];
function CalendarSection() {
  const [cursor, setCursor] = useState(() => { const now = new Date(); return new Date(now.getFullYear(), now.getMonth(), 1); });
  const [dealOpen, setDealOpen] = useState(false);
  const today = new Date(); const todayKey = `${today.getFullYear()}-${today.getMonth()}-${today.getDate()}`;
  const year = cursor.getFullYear(); const month = cursor.getMonth();
  const firstDay = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const cells: (number | null)[] = [];
  for (let i = 0; i < firstDay; i++) cells.push(null);
  for (let d = 1; d <= daysInMonth; d++) cells.push(d);
  const shift = (delta: number) => setCursor(new Date(year, month + delta, 1));
  return <div className="home-calendar-row">
    <div className="home-side-area">
      <div className="home-calendar-boxes">
        <div className="home-calendar">
          <div className="home-calendar-head">
            <div><span className="section-kicker">Kalender 2026</span><h3>{monthNames[month]} {year}</h3></div>
            <div className="home-calendar-nav">
              <button onClick={() => shift(-1)} aria-label="Bulan sebelumnya"><ChevronLeft size={16} /></button>
              <button onClick={() => setCursor(new Date(today.getFullYear(), today.getMonth(), 1))} aria-label="Bulan ini"><Calendar size={15} /></button>
              <button onClick={() => shift(1)} aria-label="Bulan berikutnya"><ChevronRight size={16} /></button>
            </div>
          </div>
          <div className="home-calendar-grid">
            {dayNames.map((d) => <span key={d} className="home-calendar-dow">{d}</span>)}
            {cells.map((day, i) => {
              if (day === null) return <span key={`blank-${i}`} className="home-calendar-empty" />;
              const isToday = `${year}-${month}-${day}` === todayKey;
              return <span key={day} className={isToday ? 'home-calendar-today' : ''}>{day}</span>;
            })}
          </div>
        </div>
      </div>
    </div>
  </div>;
}

function HomeSideCards({ onTariff }: { onTariff: () => void }) {
  const [dealOpen, setDealOpen] = useState(false);
  return <div className="home-bar-row">
    <button type="button" className="home-mini-tile home-mini-tile-tariff" onClick={onTariff}>
      <span className="home-mini-tile-icon"><Info size={17} /></span>
      <strong>Info Tarif</strong>
      <small>Pilih 24 layanan</small>
    </button>
    <button type="button" className="home-mini-tile home-mini-tile-deal" onClick={() => setDealOpen(true)}>
      <span className="home-mini-tile-icon"><Send size={17} /></span>
      <strong>Deal To Pay</strong>
      <small>Ajukan tarif</small>
    </button>
    {dealOpen && <DealToPayModal onClose={() => setDealOpen(false)} />}
  </div>;
}

function DealToPayModal({ onClose }: { onClose: () => void }) {
  const [name, setName] = useState('');
  const [request, setRequest] = useState('');
  const [tariff, setTariff] = useState('');
  const [reason, setReason] = useState('');
  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const message = `Halo kak admin, saya ingin mengajukan Deal To Pay.\n\nNama: ${name}\nLayanan/kebutuhan: ${request}\nTarif yang diajukan: ${tariff}\nAlasan pengajuan: ${reason}\n\nMohon dibantu cek apakah pengajuan ini disetujui oleh crew atau tidak. Terima kasih.`;
    window.open(whatsappLink(message), '_blank', 'noopener,noreferrer');
  };

  return <div className="modal-backdrop" onMouseDown={(event) => event.target === event.currentTarget && onClose()}>
    <div className="deal-modal">
      <div className="deal-modal-head">
        <div><span className="section-kicker">Deal To Pay</span><h2>Ajukan Deal To Pay</h2></div>
        <button onClick={onClose} aria-label="Tutup"><X size={19} /></button>
      </div>
      <p className="deal-intro">Deal To Pay adalah pengajuan tarif khusus. Kalau kamu merasa tarif yang dibutuhkan berbeda dari daftar harga, sampaikan angka pengajuanmu dan admin akan mengecek apakah crew menyetujuinya.</p>
      <div className="deal-terms">
        <strong>Syarat &amp; ketentuan</strong>
        <ul>
          <li>Pengajuan diperiksa admin terlebih dahulu, keputusan akhir mengikuti kesediaan crew.</li>
          <li>Pengajuan disetujui bukan berarti booking otomatis terkonfirmasi; jadwal tetap dicek admin.</li>
          <li>Biaya transportasi dan ketentuan lokasi tetap mengikuti aturan layanan Dampingcare.</li>
        </ul>
        <small className="deal-terms-note">Dengan mengirim pengajuan, kamu dianggap membaca dan menyetujui syarat &amp; ketentuan yang berlaku.</small>
      </div>
      <form className="deal-form" onSubmit={submit}>
        <label className="field"><span>Nama</span><input value={name} onChange={(event) => setName(event.target.value)} placeholder="Nama kamu" required /></label>
        <label className="field"><span>Layanan / kebutuhan</span><input value={request} onChange={(event) => setRequest(event.target.value)} placeholder="Contoh: Pendampingan pasien RS" required /></label>
        <label className="field"><span>Tarif yang diajukan</span><input value={tariff} onChange={(event) => setTariff(event.target.value)} placeholder="Contoh: Rp150.000" required /></label>
        <label className="field"><span>Alasan mengajukan Deal To Pay</span><textarea value={reason} onChange={(event) => setReason(event.target.value)} placeholder="Ceritakan singkat alasan pengajuanmu" rows={3} required /></label>
        <button className="primary-button deal-submit" type="submit">Kirim ke Admin <Send size={15} /></button>
      </form>
    </div>
  </div>;
}
function CatalogHygienePrices({ onAdd }: { onAdd: (subservice: string, clientType: 'Pasien' | 'Non-pasien') => void }) { return <div className="catalog-hygiene-prices"><div className="personal-head"><div><span className="section-kicker">Tarif Personal Care &amp; Hygiene</span><h2>Daftar harga sublayanan</h2><p>Harga jasa sekali datang oleh tenaga dengan latar belakang Amd.Kep, Ners, dan Kebidanan. Transportasi belum termasuk.</p></div><div className="personal-location"><MapPin size={17} /><span>Rumah, kost, atau rumah sakit<br /><small>sesuai izin dan ketentuan lokasi</small></span></div></div><div className="price-table"><div className="price-header"><span>Sublayanan</span><span>Pasien</span><span>Non-pasien</span></div>{hygieneServices.map((item) => <div className="price-line" key={item.name}><div><strong>{item.name}</strong><small>{item.description}</small></div><span>{formatPrice(item.patient)}</span><span>{item.nonPatient ? formatPrice(item.nonPatient) : '—'}</span><button onClick={() => onAdd(item.name, 'Pasien')} aria-label={`Tambah ${item.name}`}><Plus size={15} /></button></div>)}</div><div className="personal-foot"><span>Semua harga adalah harga jasa sekali datang. Transportasi belum termasuk.</span></div></div>; }
function CatalogPage({ visibleServices, search, setSearch, category, setCategory, sort, setSort, onDetail, onAdd, onCart }: { visibleServices: Service[]; search: string; setSearch: (value: string) => void; category: string; setCategory: (value: string) => void; sort: string; setSort: (value: string) => void; onDetail: (service: Service) => void; onAdd: (draft: AddDraft) => void; onCart: () => void }) { const personalService = services[22]; const addHygiene = (subservice: string, clientType: 'Pasien' | 'Non-pasien') => onAdd({ service: personalService, duration: '', subservice, clientType, note: '' }); const hospitalChoices = services.filter((service) => service.id === 1 || service.id === 24); const showHospitalChoices = (category === 'Semua' || category === 'Pendampingan Pasien') && !search; const catalogServices = showHospitalChoices ? visibleServices.filter((service) => service.id !== 1 && service.id !== 24) : visibleServices; const showHygiene = category === 'Personal Care & Hygiene' || category === 'Semua'; return <section className="shop-section catalog-section page-screen"><div className="page-width"><div className="page-title-row"><div><span className="section-kicker">Menu Layanan</span><h1>Katalog layanan</h1><p>Pilih layanan, atur opsi yang relevan, lalu tambahkan ke pesanan.</p></div><button className="quiet-button" onClick={onCart}><ShoppingBag size={16} /> Lihat keranjang</button></div><CatalogToolbar search={search} setSearch={setSearch} category={category} setCategory={setCategory} sort={sort} setSort={setSort} />{showHospitalChoices && <div className="catalog-choice-panel"><div><span className="section-kicker">Pilihan pendampingan rumah sakit</span><h2>Pilih kebutuhan pendampingan</h2><p>Rawat inap umum dan pendampingan pasien psikiatri di RSJ tersedia sebagai layanan terpisah.</p></div><div className="catalog-choice-grid">{hospitalChoices.map((service) => <ServiceCard key={service.id} service={service} onDetail={onDetail} onAdd={onAdd} />)}</div></div>}<div className="catalog-grid">{catalogServices.map((service) => <ServiceCard key={service.id} service={service} onDetail={onDetail} onAdd={onAdd} />)}</div>{showHygiene && <CatalogHygienePrices onAdd={addHygiene} />}</div></section>; }
function PersonalPage({ onAdd, onCombo }: { onAdd: (service: Service, subservice: string, clientType: 'Pasien' | 'Non-pasien') => void; onCombo: () => void }) { return <section className="page-screen"><div className="page-width"><div className="page-title-row page-title-simple"><div><span className="section-kicker">Layanan sekali datang</span><h1>Personal Care <em>& Hygiene</em></h1><p>Harga jasa sesuai data layanan. Transportasi belum termasuk dan ketersediaan dikonfirmasi admin.</p></div></div><PersonalCare onAdd={onAdd} onCombo={onCombo} /><div className="page-bridge"><div><strong>Butuh beberapa kebutuhan sekaligus?</strong><span>Susun Paket Kombinasi dari sublayanan Personal Care.</span></div><button className="primary-button" onClick={onCombo}>Buat Paket Kombinasi <ArrowRight size={16} /></button></div></div></section>; }
function ComboPage({ onAdd }: { onAdd: (drafts: AddDraft[]) => void }) { return <section className="page-screen"><div className="page-width"><div className="page-title-row page-title-simple"><div><span className="section-kicker">Atur pesananmu</span><h1>Paket Kombinasi</h1><p>Pilih beberapa sublayanan Personal Care & Hygiene. Total di bawah adalah penjumlahan harga satuan.</p></div></div><ComboBuilder onAdd={onAdd} /></div></section>; }
function CrewPage({ onContact }: { onContact: () => void }) { return <section className="page-screen crew-screen"><div className="page-width"><div className="page-title-row page-title-simple"><div><span className="section-kicker">Tim Dampingcare</span><h1>Ketersediaan crew<br /><em>dikonfirmasi admin.</em></h1><p>Setiap permintaan akan dicocokkan dengan jenis layanan, lokasi, jadwal, kebutuhan, dan ketersediaan tim pada saat pemesanan.</p></div></div><CalendarSection /><div className="crew-grid"><div className="crew-card crew-card-main"><Users size={24} /><h2>Bagaimana cara cek crew?</h2><p>Sampaikan layanan yang dipilih, tanggal, waktu mulai, durasi bila relevan, serta lokasi melalui keranjang pesanan atau WhatsApp admin.</p><button className="primary-button" onClick={onContact}>Hubungi admin <MessageCircle size={16} /></button></div><div className="crew-card"><MapPin size={21} /><h3>Area dengan crew</h3><ul className="area-list"><li>Solo / Surakarta</li><li>Karanganyar</li><li>Sukoharjo</li><li>Boyolali</li><li>Sragen</li><li>Klaten</li><li>Yogyakarta / DIY</li></ul><small className="area-note">Ketersediaan crew tetap dikonfirmasi admin sesuai jadwal dan layanan.</small></div><div className="crew-card"><Clock3 size={21} /><h3>Jadwal dan durasi</h3><p>Durasi mengikuti jenis layanan, kebutuhan, kesepakatan, dan ketersediaan tim. Tidak semua layanan selalu tersedia di setiap kota.</p></div><div className="crew-card"><ShieldCheck size={21} /><h3>Batas layanan</h3><p>Dampingcare menyediakan pendampingan dan bantuan non-medis. Layanan rumah sakit mengikuti aturan fasilitas kesehatan setempat.</p></div></div><div className="crew-note"><Info size={18} /><span>Untuk keadaan darurat, segera hubungi layanan darurat atau tenaga kesehatan yang berwenang, bukan menunggu balasan admin.</span></div></div></section>; }
function GuidePage() { return <section className="page-screen"><div className="page-width"><div className="page-title-row page-title-simple"><div><span className="section-kicker">Bantuan sebelum memesan</span><h1>Panduan, cara order,<br /><em>dan FAQ.</em></h1><p>Pelajari alur pemesanan dan istilah layanan Dampingcare.</p></div></div><HowToOrder /><GuideTerms /><Reviews /><Faq /></div></section>; }
function ContactPage({ go }: { go: (page: string) => void }) { return <section className="page-screen"><div className="page-width"><div className="page-title-row page-title-simple"><div><span className="section-kicker">Sosmed &amp; Kontak</span><h1>Mulai dari cerita<br /><em>kebutuhanmu.</em></h1><p>Sampaikan layanan, waktu, lokasi, dan kebutuhan singkat. Admin akan membantu mengecek ketersediaan serta estimasi biaya.</p></div></div><Contact go={go} /><SocialMediaSection /><div className="contact-details"><div><Phone size={19} /><strong>WhatsApp Admin</strong><span>0896 7287 4600</span></div><div><MapPin size={19} /><strong>Area utama</strong><span>Solo Raya dan Yogyakarta/DIY</span></div><div><ShieldCheck size={19} /><strong>Konfirmasi</strong><span>Ketersediaan crew dan biaya dikonfirmasi admin</span></div></div></div></section>; }

const socialAccounts = [
  { area: 'Solo', handle: 'dampingcare.solo' },
  { area: 'Sukoharjo', handle: 'dampingcare.sukoharjo' },
  { area: 'Karanganyar', handle: 'dampingcare.karanganyar' },
  { area: 'Boyolali', handle: 'dampingcare.boyolali' },
  { area: 'Sragen', handle: 'dampingcaresragen' },
  { area: 'Klaten', handle: 'dampingcare.klaten' },
  { area: 'Jogja', handle: 'dampingcare.jogja' },
];
const platforms = [
  { name: 'Instagram', href: (h: string) => `https://instagram.com/${h}`, label: 'Instagram' },
  { name: 'Threads', href: (h: string) => `https://threads.net/@${h}`, label: 'Threads' },
  { name: 'TikTok', href: (h: string) => `https://tiktok.com/@${h}`, label: 'TikTok' },
];
function SocialMediaSection() {
  return <div className="social-media-section">
    <div className="social-head">
      <span className="section-kicker">Sosmed &amp; Kontak</span>
      <h2>Ikuti sosial media Dampingcare</h2>
      <p>Pilih akun sosial media sesuai wilayah. Tap ikon untuk langsung membuka Instagram, Threads, atau TikTok.</p>
    </div>
    <div className="social-grid">
      {socialAccounts.map((account) => (
        <div className="social-card" key={account.area}>
          <div className="social-area"><MapPin size={16} />{account.area}</div>
          <div className="social-handle">@{account.handle}</div>
          <div className="social-links">
            {platforms.map((platform) => (
              <a key={platform.name} href={platform.href(account.handle)} target="_blank" rel="noopener noreferrer" className="social-link">
                {platform.name === 'Instagram' ? <Instagram size={16} /> : platform.name === 'Threads' ? <span className="threads-glyph" aria-hidden="true">@</span> : <span className="tiktok-glyph" aria-hidden="true">TT</span>}
                <span>{platform.label}</span>
              </a>
            ))}
          </div>
        </div>
      ))}
    </div>
  </div>;
}
function SectionHeading({ eyebrow, title, text }: { eyebrow: string; title: string; text: string }) { return <div className="section-heading"><span className="section-kicker">{eyebrow}</span><h2>{title}</h2><p>{text}</p></div>; }
function CatalogToolbar({ search, setSearch, category, setCategory, sort, setSort }: { search: string; setSearch: (value: string) => void; category: string; setCategory: (value: string) => void; sort: string; setSort: (value: string) => void }) { return <div className="catalog-toolbar"><label className="search-input"><Search size={17} /><input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Cari layanan..." /></label><div className="toolbar-scroll">{catalogCategories.map((item) => <button className={category === item ? 'active' : ''} onClick={() => setCategory(item)} key={item}>{item}</button>)}</div><select value={sort} onChange={(event) => setSort(event.target.value)} aria-label="Urutkan layanan"><option>Urutan awal</option><option>Harga termurah</option><option>A sampai Z</option></select></div>; }
function ServiceCard({ service, onDetail, onAdd }: { service: Service; onDetail: (service: Service) => void; onAdd: (draft: AddDraft) => void }) { const Icon = iconMap[service.icon]; return <article className="shop-card"><div className="shop-card-top"><div className="card-icon"><Icon size={19} /></div><span className="card-number">{String(service.id).padStart(2, '0')}</span></div><span className="card-tag">{service.category}</span><h3>{service.name}</h3><p>{service.short}</p><div className="card-price">{service.priceFrom ? `Mulai ${formatPrice(service.priceFrom)}` : 'Hubungi admin untuk harga'}</div><div className="card-actions"><button className="detail-link" onClick={() => onDetail(service)}>Lihat detail</button><button className="add-button" onClick={() => onAdd({ service, duration: '', subservice: '', clientType: 'Pasien', note: '' })}><Plus size={15} /> Tambah</button></div></article>; }

function AddToOrderSheet({ draft, setDraft, onConfirm }: { draft: AddDraft; setDraft: (value: AddDraft | null) => void; onConfirm: (draft: AddDraft) => void }) { const isHygiene = draft.service.category === 'Personal Care & Hygiene'; const update = (key: keyof AddDraft, value: string) => setDraft({ ...draft, [key]: value }); return <div className="modal-backdrop" onMouseDown={(event) => event.target === event.currentTarget && setDraft(null)}><div className="order-sheet"><div className="sheet-handle" /><div className="sheet-head"><div><span className="section-kicker">Tambah ke pesanan</span><h2>{draft.service.name}</h2></div><button onClick={() => setDraft(null)} aria-label="Tutup"><X /></button></div><p className="sheet-description">{draft.service.description}</p>{draft.service.durationOptions && <label className="field"><span>Durasi layanan</span><select value={draft.duration} onChange={(event) => update('duration', event.target.value)}><option value="">Pilih durasi</option>{durations.map((option) => <option key={option}>{option}</option>)}</select></label>}{isHygiene && <><label className="field"><span>Sublayanan</span><select value={draft.subservice} onChange={(event) => update('subservice', event.target.value)}><option value="">Pilih sublayanan</option>{hygieneServices.map((item) => <option key={item.name}>{item.name}</option>)}</select></label><div className="choice-row"><span>Untuk</span><button className={draft.clientType === 'Pasien' ? 'chosen' : ''} onClick={() => update('clientType', 'Pasien')}>Pasien</button><button className={draft.clientType === 'Non-pasien' ? 'chosen' : ''} onClick={() => update('clientType', 'Non-pasien')}>Non-pasien</button></div>{draft.subservice && <div className="live-price">{formatPrice(findPrice(draft.subservice, draft.clientType))}<small>Harga jasa sekali datang, transportasi belum termasuk.</small></div>}</>}<label className="field"><span>Catatan singkat</span><textarea value={draft.note} onChange={(event) => update('note', event.target.value)} placeholder="Tambahkan kebutuhan atau catatan" rows={3} /></label><div className="sheet-notice"><ShieldCheck size={16} /><span>{draft.service.note || 'Layanan pendampingan bersifat non-medis dan mengikuti ketentuan fasilitas kesehatan.'}</span></div><button className="primary-button full-width" disabled={isHygiene && !draft.subservice} onClick={() => onConfirm(draft)}>Tambahkan ke pesanan <ShoppingBag size={16} /></button></div></div>; }

function PersonalCare({ onAdd, onCombo }: { onAdd: (service: Service, subservice: string, clientType: 'Pasien' | 'Non-pasien') => void; onCombo?: () => void }) { const service = services[22]; return <section id="personal-care" className="shop-section personal-section"><div className="page-width"><div className="personal-head"><div><span className="section-kicker">Kategori khusus · layanan sekali datang</span><h2>Personal Care <em>& Hygiene</em></h2><p>Layanan dilakukan oleh tenaga dengan latar belakang Amd.Kep, Ners, dan Kebidanan sesuai kompetensi dan ketersediaan tim.</p></div><div className="personal-location"><MapPin size={17} /><span>Rumah, kost, atau rumah sakit<br /><small>sesuai izin dan ketentuan lokasi</small></span></div></div><div className="price-table"><div className="price-header"><span>Sublayanan</span><span>Pasien</span><span>Non-pasien</span></div>{hygieneServices.map((item) => <div className="price-line" key={item.name}><div><strong>{item.name}</strong><small>{item.description}</small></div><span>{formatPrice(item.patient)}</span><span>{formatPrice(item.nonPatient)}</span><button onClick={() => onAdd(service, item.name, 'Pasien')} aria-label={`Tambah ${item.name}`}><Plus size={15} /></button></div>)}</div><div className="personal-foot"><span>Semua harga adalah harga jasa sekali datang. Transportasi belum termasuk.</span><button className="link-button" onClick={() => onCombo ? onCombo() : document.getElementById('paket')?.scrollIntoView({ behavior: 'smooth' })}>Buat paket kombinasi <ArrowRight size={15} /></button></div></div></section>; }
function ComboBuilder({ onAdd }: { onAdd: (drafts: AddDraft[]) => void }) { const service = services[22]; const [selected, setSelected] = useState<string[]>([]); const [type, setType] = useState<'Pasien' | 'Non-pasien'>('Pasien'); const total = selected.reduce((sum, name) => sum + (findPrice(name, type) || 0), 0); const toggle = (name: string) => setSelected((current) => current.includes(name) ? current.filter((item) => item !== name) : [...current, name]); const add = () => { onAdd(selected.map((name) => ({ service, duration: '', subservice: name, clientType: type, note: 'Pilihan dari Paket Kombinasi' }))); setSelected([]); }; return <section id="paket" className="shop-section combo-section"><div className="page-width combo-layout"><div className="combo-copy"><span className="section-kicker">Paket kombinasi</span><h2>Susun kebutuhanmu sendiri.</h2><p>Pilih beberapa sublayanan Personal Care & Hygiene. Total di bawah adalah penjumlahan harga satuan, bukan harga paket baru.</p><div className="package-offer"><Sparkles size={17} /><span><strong>Personal Hygiene Lengkap</strong><small>Mulai Rp85.000 pasien / Rp75.000 non-pasien. Rincian dikonfirmasi admin.</small></span></div><button className="download-button" onClick={downloadPriceList}><ArrowDown size={15} /> Unduh daftar harga sebagai gambar</button></div><div className="combo-box"><div className="combo-top"><span>Pilih sublayanan</span><div><button className={type === 'Pasien' ? 'chosen' : ''} onClick={() => setType('Pasien')}>Pasien</button><button className={type === 'Non-pasien' ? 'chosen' : ''} onClick={() => setType('Non-pasien')}>Non-pasien</button></div></div><div className="combo-options">{hygieneServices.map((item) => <button className={selected.includes(item.name) ? 'selected' : ''} key={item.name} onClick={() => toggle(item.name)}><span>{selected.includes(item.name) ? <Check size={14} /> : <Plus size={14} />}</span>{item.name}<small>{formatPrice(findPrice(item.name, type))}</small></button>)}</div><div className="combo-total"><span>{selected.length} sublayanan dipilih<strong>Estimasi jasa, transportasi belum termasuk</strong></span><b>{formatPrice(total)}</b></div><button className="primary-button full-width" disabled={!selected.length} onClick={add}>Tambahkan ke pesanan <ShoppingBag size={16} /></button></div></div></section>; }
function downloadPriceList() { const rows = hygieneServices.map((item) => `<text x="36" y="${80 + hygieneServices.indexOf(item) * 27}" font-family="Arial" font-size="14" fill="#242424">${item.name} — Rp${item.patient.toLocaleString('id-ID')} / ${item.nonPatient ? `Rp${item.nonPatient.toLocaleString('id-ID')}` : 'Tidak dicantumkan'}</text>`).join(''); const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="900" height="${120 + hygieneServices.length * 27}" viewBox="0 0 900 ${120 + hygieneServices.length * 27}"><rect width="100%" height="100%" fill="#f2f7ff"/><text x="36" y="40" font-family="Arial" font-size="24" font-weight="700" fill="#3989E8">Dampingcare — Personal Care &amp; Hygiene</text>${rows}<text x="36" y="${105 + hygieneServices.length * 27}" font-family="Arial" font-size="12" fill="#697589">Harga jasa sekali datang, transportasi belum termasuk.</text></svg>`; const link = document.createElement('a'); link.href = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`; link.download = 'dampingcare-personal-care-hygiene.svg'; link.click(); }

function HowToOrder() { const steps = [['01', 'Pilih layanan', 'Cari atau pilih kategori, lalu tap layanan yang sesuai kebutuhan.'], ['02', 'Atur pesanan', 'Pilih durasi atau kategori pasien/non-pasien, lalu tambahkan ke keranjang.'], ['03', 'Kirim ke WhatsApp', 'Isi data singkat, kirim pesan, dan tunggu konfirmasi ketersediaan serta biaya.']]; return <section id="cara-order" className="shop-section how-section"><div className="page-width"><SectionHeading eyebrow="Cara order" title="Tiga langkah, satu pesan." text="Pesan beberapa kebutuhan sekaligus dalam satu keranjang tanpa menyimpan data pribadi di website." /><div className="how-grid">{steps.map(([number, title, text]) => <div className="how-card" key={number}><span>{number}</span><h3>{title}</h3><p>{text}</p></div>)}</div></div></section>; }
function GuideTerms() { const [open, setOpen] = useState<'meaning' | 'terms' | null>(null); return <section id="panduan" className="shop-section guide-section"><div className="page-width guide-layout"><div><span className="section-kicker">Panduan istilah & SNK</span><h2>Supaya lebih jelas<br />sebelum memesan.</h2><p>Informasi ringkas dari ketentuan layanan Dampingcare.</p></div><div className="guide-accordions"><GuideAccordion title="Apa artinya?" icon={<BookOpen size={17} />} open={open === 'meaning'} onClick={() => setOpen(open === 'meaning' ? null : 'meaning')}><div className="term-list">{guideTerms.map(([title, text]) => <div key={title}><strong>{title}</strong><span>{text}</span></div>)}</div></GuideAccordion><GuideAccordion title="Ketentuan umum" icon={<ShieldCheck size={17} />} open={open === 'terms'} onClick={() => setOpen(open === 'terms' ? null : 'terms')}><ul>{commonTerms.map((term) => <li key={term}>{term}</li>)}</ul><p>Rincian ketentuan lain dikonfirmasi admin saat pemesanan.</p></GuideAccordion></div></div></section>; }
function GuideAccordion({ title, icon, open, onClick, children }: { title: string; icon: ReactNode; open: boolean; onClick: () => void; children: ReactNode }) { return <div className={`guide-item ${open ? 'open' : ''}`}><button onClick={onClick}><span>{icon}{title}</span><ChevronDown size={17} /></button>{open && <div className="guide-body">{children}</div>}</div>; }
function Reviews() { return <section id="ulasan" className="shop-section reviews-section"><div className="page-width reviews-layout"><div><span className="section-kicker">Ulasan pembeli</span><h2>Ceritakan pengalamanmu.</h2><p>Ulasan tidak langsung dipublikasikan. Admin akan mengecek terlebih dahulu untuk menjaga privasi dan kualitas informasi.</p><div className="empty-reviews"><MessageCircle size={22} /><strong>Belum ada ulasan yang ditampilkan.</strong><span>Ulasan asli akan ditambahkan setelah diperiksa.</span></div></div><div className="review-link-card"><span className="section-kicker">Ulasan</span><h3>Kirim ulasanmu lewat link</h3><p>Tinggal buka tautan di bawah, lalu tulis ulasanmu di sana. Aman, tanpa perlu mengisi data di website ini.</p><a className="review-link-button" href="#" onClick={(e) => e.preventDefault()}>Buka Link Ulasan <ArrowRight size={15} /></a><small>Link ulasan menyusul.</small></div></div></section>; }
function Faq() { const [open, setOpen] = useState<number | null>(null); return <section id="faq" className="shop-section faq-section"><div className="page-width faq-layout"><div><span className="section-kicker">Pertanyaan umum</span><h2>Masih ingin tahu?</h2><p>Temukan jawaban singkat sebelum memasukkan layanan ke pesanan.</p><CircleHelp className="faq-icon" size={34} /></div><div className="faq-list">{faqs.map(([question, answer], index) => <div className={`faq-row ${open === index ? 'open' : ''}`} key={question}><button onClick={() => setOpen(open === index ? null : index)}><span>{question}</span><ChevronDown size={17} /></button>{open === index && <p>{answer}</p>}</div>)}</div></div></section>; }
function Contact({ go }: { go: (anchor: string) => void }) { return <section id="kontak" className="contact-section"><div className="page-width contact-box"><div><span className="section-kicker">Belum yakin memilih?</span><h2>Ceritakan kebutuhanmu<br /><em>kepada admin.</em></h2><p>Admin akan membantu mengecek ketersediaan crew, area, dan estimasi biaya.</p></div><div className="contact-actions"><a className="primary-button" href={whatsappLink()} target="_blank" rel="noreferrer"><MessageCircle size={17} /> Chat WhatsApp</a><button className="quiet-button" onClick={() => go('katalog')}>Kembali ke katalog <ArrowRight size={16} /></button></div></div></section>; }
function MarqueeMessage() { return <div className="marquee-message" role="status"><div className="marquee-message-text">{ucapanTeks}</div></div>; }
const mascotAsset = '/IMG_20260918_063548_262AAA.png';
function Mascot() { return <img className="maskot-dampingcare" src={mascotAsset} alt="Maskot Dampingcare" aria-hidden="true" />; }
function BottomNav({ page, go, cartCount, onCart }: { page: string; go: (page: string) => void; cartCount: number; onCart: () => void }) { const tabs = [{ page: 'home', label: 'Beranda', icon: Home }, { page: 'catalog', label: 'Katalog', icon: LayoutGrid}, { page: 'crew', label: 'Kalender & Crew', icon: Users }, { page: 'guide', label: 'Panduan', icon: FileText }, { page: 'contact', label: 'Sosmed & Kontak', icon: MessageCircle }]; return <nav className="bottom-nav" aria-label="Navigasi utama">{tabs.map(({ page: tabPage, label, icon: Icon }) => <button className={page === tabPage ? 'active' : ''} key={tabPage} onClick={() => go(tabPage)}><Icon size={21} /><span>{label}</span></button>)}<button className="bottom-cart" onClick={onCart}><ShoppingBag size={21} /><span>Pesanan</span>{cartCount > 0 && <b>{cartCount}</b>}</button></nav>; }
function DetailView({ service, onBack, onAsk }: { service: Service; onBack: () => void; onAsk: (service: Service) => void }) { const Icon = iconMap[service.icon]; return <section className="detail-view"><div className="page-width"><button className="back-link" onClick={onBack}>← Kembali ke katalog</button><div className="detail-card"><div className="detail-top"><div className="card-icon"><Icon size={21} /></div><span className="card-tag">{service.category}</span><h1>{service.name}</h1><p>{service.description}</p></div><div className="detail-columns"><div><h2>Yang termasuk</h2><ul>{service.details.map((item) => <li key={item}><Check size={16} />{item}</li>)}</ul><h2>Area & ketersediaan</h2><p className="muted-copy">Solo Raya dan Yogyakarta/DIY untuk layanan yang sesuai. Cakupan aktual, jadwal, transportasi, dan ketersediaan crew perlu dikonfirmasi admin.</p></div><aside><span className="section-kicker">Siap menanyakan layanan ini?</span><h3>Bicarakan kebutuhanmu dengan admin.</h3><p>{service.note || 'Layanan bersifat non-medis dan dilaksanakan sesuai kesepakatan serta aturan fasilitas kesehatan.'}</p><button className="primary-button full-width" onClick={() => onAsk(service)}>Tanyakan via WhatsApp <MessageCircle size={16} /></button></aside></div></div></div></section>; }

function ConfirmModal({ url, onClose }: { url: string; onClose: () => void }) { return <div className="modal-backdrop"><div className="confirm-modal"><div className="confirm-icon"><Check size={22} /></div><h2>Pesanan sudah disiapkan di WhatsApp.</h2><p>Kirim pesannya dan tunggu konfirmasi dari admin. Pesanan belum dianggap terkonfirmasi sebelum admin membalas.</p><div><button className="primary-button" onClick={() => window.open(url, '_blank', 'noopener,noreferrer')}>Buka WhatsApp lagi <MessageCircle size={15} /></button><button className="quiet-button" onClick={onClose}>Tutup</button></div></div></div>; }
function whatsappLink(text = 'Halo Admin Dampingcare, saya ingin menanyakan pemesanan layanan.\n\nMohon informasi ketersediaan crew dan estimasi biaya. Terima kasih.') { return `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(text)}`; }

export default App;
