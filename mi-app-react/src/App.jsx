import { useState, useEffect, useRef } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import {
  Car, Shield, Star, Users, Award, Phone, Mail, MapPin,
  Clock, Zap, CheckCircle, ChevronRight, Menu, X, MessageCircle,
  Fuel, Settings, Gauge, Calendar, CreditCard,
  Wrench, ClipboardList, PiggyBank, TrendingUp, Headphones,
  Share2, AtSign, Send, Play, ChevronLeft, BadgeCheck,
  Tag, Info
} from "lucide-react";

// ── DATA ──────────────────────────────────────────────────────────────────────

const VEHICLES = [
  {
    id: 1, brand: "BMW", model: "Serie 3 330i", year: 2024, fuel: "Nafta",
    transmission: "Automática", km: "0 km", price: "USD 58.900",
    image: "https://images.unsplash.com/photo-1555215695-3004980ad54e?w=800&q=80",
    color: "Azul Mediterráneo", doors: 4, power: "258 CV", engine: "2.0L Turbo",
    description: "El BMW Serie 3 330i combina deportividad y confort en su máxima expresión. Con su motor TwinPower Turbo de 258 CV, alcanza los 100 km/h en solo 5,8 segundos. Equipamiento full: pantalla táctil 12.3\", cuero deportivo, techo panorámico y sistema iDrive 8.",
    features: ["Techo panorámico", "Cuero deportivo", "Apple CarPlay / Android Auto", "Cámara 360°", "Sensores de estacionamiento", "Asientos con memoria"],
  },
  {
    id: 2, brand: "Mercedes-Benz", model: "GLC 300 4MATIC", year: 2024, fuel: "Nafta",
    transmission: "Automática", km: "0 km", price: "USD 74.500",
    image: "https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?w=800&q=80",
    color: "Blanco Polar", doors: 5, power: "258 CV", engine: "2.0L Turbo",
    description: "El GLC 300 4MATIC redefine el lujo en los SUV premium. Con tracción total inteligente, pantalla MBUX de 11.9\" y suspensión air-matic adaptativa, ofrece una experiencia de conducción sin igual tanto en ciudad como en ruta.",
    features: ["Tracción 4MATIC", "MBUX Display 11.9\"", "Suspensión air-matic", "Burmester Sound", "Faros LED inteligentes", "Head-up display"],
  },
  {
    id: 3, brand: "Audi", model: "Q5 45 TFSI", year: 2023, fuel: "Nafta",
    transmission: "Automática", km: "12.000 km", price: "USD 49.800",
    image: "https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?w=800&q=80",
    color: "Gris Quantum", doors: 5, power: "245 CV", engine: "2.0L TFSI",
    description: "El Audi Q5 45 TFSI quattro combina diseño sofisticado con tecnología de última generación. Virtual Cockpit Plus de 12.3\", sistema de sonido Bang & Olufsen y el legendario quattro AWD lo convierten en el SUV premium más completo del segmento.",
    features: ["Quattro AWD", "Virtual Cockpit Plus", "Bang & Olufsen Sound", "Matrix LED", "Asistente de tráfico", "Wireless charging"],
  },
  {
    id: 4, brand: "Toyota", model: "Hilux GR Sport", year: 2024, fuel: "Diésel",
    transmission: "Automática", km: "0 km", price: "USD 42.300",
    image: "https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?w=800&q=80",
    color: "Negro Ónix", doors: 4, power: "204 CV", engine: "2.8L D-4D",
    description: "La Hilux GR Sport lleva la leyenda de la pick-up más vendida a otro nivel. Con su motor diésel de 204 CV, suspensión GR Sport reforzada y diferencial trasero tipo LSD, está preparada para cualquier desafío. Exterior agresivo con detalles GR exclusivos.",
    features: ["Diferencial LSD", "Suspensión GR Sport", "Modo 4WD", "Cámara de reversa HD", "JBL Premium Audio", "Asientos GR sport"],
  },
  {
    id: 5, brand: "Volkswagen", model: "Tiguan Allspace R-Line", year: 2023, fuel: "Nafta",
    transmission: "Automática", km: "8.500 km", price: "USD 38.700",
    image: "https://images.unsplash.com/photo-1541899481282-d53bffe3c35d?w=800&q=80",
    color: "Plata Reflex", doors: 5, power: "190 CV", engine: "2.0L TSI",
    description: "El Tiguan Allspace R-Line ofrece 7 plazas en un paquete deportivo y elegante. Con tracción 4Motion, Digital Cockpit Pro y el sistema de infoentretenimiento Discover Pro, es la opción perfecta para familias que no quieren renunciar al dinamismo.",
    features: ["7 asientos", "4Motion AWD", "Digital Cockpit Pro", "Discover Pro", "Techo panorámico", "Portón eléctrico"],
  },
  {
    id: 6, brand: "Ford", model: "Mustang GT 5.0", year: 2024, fuel: "Nafta",
    transmission: "Manual", km: "0 km", price: "USD 61.200",
    image: "https://images.unsplash.com/photo-1544636331-e26879cd4d9b?w=800&q=80",
    color: "Rojo Race Red", doors: 2, power: "450 CV", engine: "5.0L V8",
    description: "El Mustang GT 5.0 V8 es una leyenda americana sin igual. Su motor V8 de 450 CV produce un sonido inconfundible y una potencia brutalmente adictiva. Pantalla SYNC 4 de 12.4\", modos de conducción Sport/Track y Brembo performance brakes.",
    features: ["Motor V8 5.0L", "450 CV", "Brembo Sport Brakes", "SYNC 4 12.4\"", "Launch Control", "Active Valve Exhaust"],
  },
  {
    id: 7, brand: "Jeep", model: "Grand Cherokee L", year: 2023, fuel: "Nafta",
    transmission: "Automática", km: "15.000 km", price: "USD 55.400",
    image: "https://images.unsplash.com/photo-1625231338046-86e2f58e17c8?w=800&q=80",
    color: "Verde Sting-Gray", doors: 5, power: "293 CV", engine: "3.6L V6",
    description: "El Grand Cherokee L es el SUV de 3 filas más capaz y lujoso de Jeep. Con sistema Quadra-Trac II, pantallas duales de 10.1\" y 10.25\", suspensión Quadra-Lift air suspension y capacidad de remolque de 3.500 kg, puede con todo.",
    features: ["Quadra-Trac II AWD", "3 filas de asientos", "Pantalla dual", "Suspensión air-lift", "McIntosh Audio", "Remolque 3.500 kg"],
  },
  {
    id: 8, brand: "Honda", model: "Civic Type R", year: 2024, fuel: "Nafta",
    transmission: "Manual", km: "0 km", price: "USD 44.900",
    image: "https://images.unsplash.com/photo-1590362891991-f776e747a588?w=800&q=80",
    color: "Blanco Championship", doors: 4, power: "330 CV", engine: "2.0L VTEC Turbo",
    description: "El Civic Type R es el hatchback de tracción delantera más rápido del mundo en Nürburgring. Su motor VTEC Turbo de 330 CV, caja manual de 6 velocidades perfecta y sistema de escape triple trasero lo hacen único. Para los que viven para conducir.",
    features: ["330 CV VTEC Turbo", "Récord Nürburgring", "Caja manual 6 vel.", "Diferencial LSD", "Frenos Brembo", "Log R display"],
  },
];

const PLANS = [
  {
    id: 1, title: "Plan Inicial", subtitle: "Entrega + Cuotas",
    description: "Ideal para quienes tienen capital inicial y quieren financiar el resto con cuotas accesibles.",
    benefits: ["Entrega mínima del 30%", "Hasta 60 cuotas fijas", "Tasa preferencial", "Sin gastos de gestión", "Seguro incluido primer año"],
    cta: "Comenzar ahora", highlight: false, badge: null,
  },
  {
    id: 2, title: "Plan Total", subtitle: "100% Financiado",
    description: "Llevate tu vehículo sin entregar nada. Financiamos el total con las mejores condiciones del mercado.",
    benefits: ["Sin entrega inicial", "Hasta 84 cuotas", "Aprobación en 24 hs", "Trámites sin costo", "Garantía extendida incluida", "Seguro sin cargo 6 meses"],
    cta: "Quiero este plan", highlight: true, badge: "Más elegido",
  },
  {
    id: 3, title: "Leasing", subtitle: "Para empresas y autónomos",
    description: "La solución inteligente para empresas que quieren optimizar su flota con beneficios impositivos.",
    benefits: ["Beneficios fiscales", "Flota corporativa", "Renovación automática", "Mantenimiento incluido", "Cobertura total"],
    cta: "Consultar empresa", highlight: false, badge: null,
  },
];

const SERVICES = [
  { icon: Car, label: "Venta de Usados" },
  { icon: Zap, label: "Venta de 0 km" },
  { icon: PiggyBank, label: "Plan de Ahorro" },
  { icon: CreditCard, label: "Financiación" },
  { icon: ClipboardList, label: "Gestoría" },
  { icon: Shield, label: "Seguro Automotor" },
  { icon: Wrench, label: "Taller Oficial" },
  { icon: Settings, label: "Test Drive" },
];

const TESTIMONIALS = [
  { id: 1, name: "Martín Rodríguez", role: "Empresario", comment: "Increíble experiencia de compra. El equipo me asesoró en todo momento y conseguí el mejor precio del mercado. En menos de 48 horas tenía mi BMW en la puerta de casa.", rating: 5, avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&q=80" },
  { id: 2, name: "Valentina López", role: "Arquitecta", comment: "Profesionalismo y calidez en cada paso. La financiación que me ofrecieron fue la mejor que encontré en todo el mercado. Sin dudas volvería a comprar aquí.", rating: 5, avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&q=80" },
  { id: 3, name: "Carlos Mendez", role: "Médico", comment: "Ya es la tercera vez que compro en esta concesionaria. La atención es siempre impecable y los vehículos superan mis expectativas. Recomiendo al 100%.", rating: 5, avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&q=80" },
];

const BRANDS = ["Toyota", "Ford", "Volkswagen", "Chevrolet", "Renault", "Fiat", "Peugeot", "Honda", "Nissan", "Jeep", "BMW", "Mercedes-Benz", "Audi"];

const WHY_US = [
  { icon: Headphones, title: "Atención personalizada", desc: "Un asesor dedicado te acompaña en cada etapa del proceso." },
  { icon: Shield, title: "Garantía certificada", desc: "Todos nuestros vehículos cuentan con garantía oficial de fábrica." },
  { icon: BadgeCheck, title: "Vehículos certificados", desc: "Inspección técnica completa y documentación en orden." },
  { icon: TrendingUp, title: "Precios competitivos", desc: "Las mejores ofertas del mercado, sin costos ocultos." },
  { icon: Zap, title: "Entrega inmediata", desc: "Stock disponible para entrega en 24/48 horas." },
  { icon: Users, title: "+20 años de trayectoria", desc: "Más de dos décadas siendo referentes del sector automotor." },
];

const STATS = [
  { icon: Car, value: "+2.500", label: "Vehículos vendidos" },
  { icon: Award, value: "20", label: "Años de experiencia" },
  { icon: Users, value: "98%", label: "Clientes satisfechos" },
  { icon: Star, value: "+15", label: "Marcas oficiales" },
];

const NAV_LINKS = ["Inicio", "Nosotros", "Vehículos", "Planes", "Servicios", "Testimonios", "Contacto"];

// ── ANIMATION HELPERS ─────────────────────────────────────────────────────────

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
};

const fadeIn = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.7 } },
};

const staggerChildren = {
  visible: { transition: { staggerChildren: 0.12 } },
};

function AnimatedSection({ children, className = "" }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });
  return (
    <motion.div ref={ref} initial="hidden" animate={isInView ? "visible" : "hidden"} variants={staggerChildren} className={className}>
      {children}
    </motion.div>
  );
}

// ── VEHICLE MODAL ─────────────────────────────────────────────────────────────

function VehicleModal({ vehicle, onClose, onConsult }) {
  useEffect(() => {
    document.body.style.overflow = "hidden";
    const onKey = (e) => { if (e.key === "Escape") onClose(); };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [onClose]);

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-8"
        onClick={onClose}
      >
        {/* Backdrop */}
        <div className="absolute inset-0 bg-gray-900/60 backdrop-blur-sm" />

        {/* Panel */}
        <motion.div
          initial={{ opacity: 0, scale: 0.94, y: 30 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.94, y: 30 }}
          transition={{ duration: 0.35, ease: "easeOut" }}
          className="relative bg-white rounded-3xl shadow-2xl w-full max-w-4xl max-h-[90vh] overflow-y-auto"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Close */}
          <button onClick={onClose}
            className="absolute top-4 right-4 z-10 w-9 h-9 bg-white border border-gray-200 rounded-full flex items-center justify-center hover:bg-gray-100 transition-colors shadow-sm">
            <X size={17} className="text-gray-600" />
          </button>

          {/* Hero image */}
          <div className="relative h-64 md:h-80 overflow-hidden rounded-t-3xl">
            <img src={vehicle.image} alt={`${vehicle.brand} ${vehicle.model}`} className="w-full h-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-gray-900/70 via-gray-900/20 to-transparent" />
            <div className="absolute bottom-5 left-6 right-6 flex items-end justify-between">
              <div>
                <span className="bg-blue-600 text-white text-xs font-bold px-3 py-1 rounded-lg mb-2 inline-block">{vehicle.brand}</span>
                <h2 className="text-white text-2xl md:text-3xl font-black">{vehicle.model}</h2>
                <p className="text-gray-300 text-sm mt-0.5">{vehicle.year} · {vehicle.color}</p>
              </div>
              <div className="text-right">
                <p className="text-gray-300 text-xs">Precio</p>
                <p className="text-white text-2xl font-black">{vehicle.price}</p>
              </div>
            </div>
          </div>

          {/* Content */}
          <div className="p-6 md:p-8">
            {/* Specs grid */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-7">
              {[
                { icon: Fuel, label: "Combustible", value: vehicle.fuel },
                { icon: Settings, label: "Transmisión", value: vehicle.transmission },
                { icon: Gauge, label: "Kilometraje", value: vehicle.km },
                { icon: Zap, label: "Potencia", value: vehicle.power },
                { icon: Info, label: "Motor", value: vehicle.engine },
                { icon: Calendar, label: "Año", value: vehicle.year },
                { icon: Car, label: "Puertas", value: `${vehicle.doors} puertas` },
                { icon: Tag, label: "Color", value: vehicle.color },
              ].map(({ icon: Icon, label, value }) => (
                <div key={label} className="bg-gray-50 border border-gray-200 rounded-xl p-3 flex flex-col gap-1">
                  <div className="flex items-center gap-1.5">
                    <Icon size={13} className="text-blue-500" />
                    <p className="text-xs text-gray-400 font-semibold">{label}</p>
                  </div>
                  <p className="text-sm font-bold text-gray-900">{value}</p>
                </div>
              ))}
            </div>

            {/* Description */}
            <div className="mb-7">
              <h3 className="text-gray-900 font-bold text-base mb-2">Descripción</h3>
              <p className="text-gray-500 text-sm leading-relaxed">{vehicle.description}</p>
            </div>

            {/* Features */}
            <div className="mb-8">
              <h3 className="text-gray-900 font-bold text-base mb-3">Equipamiento destacado</h3>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                {vehicle.features.map((f) => (
                  <div key={f} className="flex items-center gap-2 text-sm text-gray-600">
                    <CheckCircle size={14} className="text-blue-500 shrink-0" />
                    {f}
                  </div>
                ))}
              </div>
            </div>

            {/* CTA buttons */}
            <div className="flex flex-col sm:flex-row gap-3 pt-2 border-t border-gray-100">
              <motion.button
                whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}
                onClick={() => onConsult(vehicle)}
                className="flex-1 bg-gradient-to-r from-blue-600 to-blue-700 text-white font-bold py-3.5 rounded-xl hover:from-blue-500 hover:to-blue-600 transition-all shadow-lg shadow-blue-200 flex items-center justify-center gap-2">
                <MessageCircle size={17} /> Consultar por este auto
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}
                onClick={onClose}
                className="sm:w-40 border-2 border-gray-200 text-gray-600 font-bold py-3.5 rounded-xl hover:border-blue-300 hover:text-blue-600 transition-all flex items-center justify-center gap-2">
                <X size={16} /> Cerrar
              </motion.button>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}

// ── APP ───────────────────────────────────────────────────────────────────────

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeTestimonial, setActiveTestimonial] = useState(0);
  const [selectedVehicle, setSelectedVehicle] = useState(null);
  const [formData, setFormData] = useState({ nombre: "", apellido: "", email: "", telefono: "", vehiculo: "", mensaje: "" });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setMenuOpen(false);
  };

  const handleChange = (e) => setFormData((p) => ({ ...p, [e.target.name]: e.target.value }));

  // Pre-fill the contact form with the selected vehicle and scroll to it
  const handleConsult = (vehicle) => {
    setSelectedVehicle(null);
    setFormData((p) => ({ ...p, vehiculo: `${vehicle.brand} ${vehicle.model}` }));
    setTimeout(() => scrollTo("contacto"), 100);
  };

  return (
    <div className="bg-white text-gray-900 min-h-screen overflow-x-hidden font-sans">

      {/* ── VEHICLE MODAL ────────────────────────────────────────────────── */}
      {selectedVehicle && (
        <VehicleModal
          vehicle={selectedVehicle}
          onClose={() => setSelectedVehicle(null)}
          onConsult={handleConsult}
        />
      )}

      {/* ── NAVBAR ─────────────────────────────────────────────────────────── */}
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${scrolled ? "bg-white/95 backdrop-blur-xl border-b border-gray-200 shadow-sm" : "bg-transparent"}`}>
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} className="flex items-center gap-2 cursor-pointer" onClick={() => scrollTo("inicio")}>
            <div className="w-9 h-9 bg-gradient-to-br from-blue-600 to-blue-800 rounded-lg flex items-center justify-center shadow-lg shadow-blue-200">
              <Car size={18} className="text-white" />
            </div>
            <span className="text-xl font-black tracking-tight text-gray-900">APEX<span className="text-blue-600">MOTORS</span></span>
          </motion.div>

          <div className="hidden lg:flex items-center gap-7">
            {NAV_LINKS.map((link) => (
              <button key={link} onClick={() => scrollTo(link.toLowerCase())}
                className="text-sm text-gray-500 hover:text-blue-600 transition-colors duration-200 relative group font-medium">
                {link}
                <span className="absolute -bottom-0.5 left-0 w-0 h-px bg-blue-600 group-hover:w-full transition-all duration-300" />
              </button>
            ))}
          </div>

          <div className="hidden lg:flex items-center gap-3">
            <motion.button whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.97 }}
              onClick={() => scrollTo("contacto")}
              className="bg-gradient-to-r from-blue-600 to-blue-700 text-white text-sm font-semibold px-5 py-2.5 rounded-xl hover:from-blue-500 hover:to-blue-600 transition-all shadow-lg shadow-blue-200">
              Solicitar Asesor
            </motion.button>
          </div>

          <button onClick={() => setMenuOpen(!menuOpen)} className="lg:hidden text-gray-600 hover:text-blue-600">
            {menuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        <AnimatePresence>
          {menuOpen && (
            <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} exit={{ opacity: 0, height: 0 }}
              className="lg:hidden bg-white border-t border-gray-100 shadow-lg">
              <div className="px-6 py-5 flex flex-col gap-4">
                {NAV_LINKS.map((link) => (
                  <button key={link} onClick={() => scrollTo(link.toLowerCase())}
                    className="text-left text-gray-600 hover:text-blue-600 text-base font-medium transition-colors">
                    {link}
                  </button>
                ))}
                <button onClick={() => scrollTo("contacto")}
                  className="bg-gradient-to-r from-blue-600 to-blue-700 text-white font-semibold px-5 py-3 rounded-xl text-center mt-2">
                  Solicitar Asesor
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      {/* ── HERO ───────────────────────────────────────────────────────────── */}
      <section id="inicio" className="relative min-h-screen flex items-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-slate-50 via-white to-blue-50" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_70%_60%_at_70%_50%,rgba(37,99,235,0.08),transparent)]" />
        <div className="absolute top-20 left-10 w-96 h-96 bg-blue-100/60 rounded-full blur-[120px]" />
        <div className="absolute bottom-10 right-10 w-80 h-80 bg-blue-200/40 rounded-full blur-[100px]" />
        <div className="absolute inset-0 opacity-[0.025]" style={{ backgroundImage: "linear-gradient(rgba(37,99,235,0.8) 1px, transparent 1px), linear-gradient(90deg, rgba(37,99,235,0.8) 1px, transparent 1px)", backgroundSize: "60px 60px" }} />

        <div className="relative max-w-7xl mx-auto px-6 py-32 grid lg:grid-cols-2 gap-12 items-center w-full">
          <motion.div initial="hidden" animate="visible" variants={staggerChildren} className="flex flex-col gap-6">
            <motion.div variants={fadeUp} className="inline-flex items-center gap-2 bg-blue-50 border border-blue-200 text-blue-600 text-xs font-semibold px-4 py-2 rounded-full w-fit">
              <div className="w-1.5 h-1.5 bg-blue-500 rounded-full animate-pulse" />
              Concesionaria Premium · Neuquén
            </motion.div>

            <motion.h1 variants={fadeUp} className="text-5xl md:text-6xl lg:text-7xl font-black leading-[1.05] tracking-tight text-gray-900">
              Encontrá el{" "}
              <span className="bg-gradient-to-r from-blue-600 via-blue-500 to-blue-400 bg-clip-text text-transparent">
                vehículo
              </span>{" "}
              que siempre soñaste
            </motion.h1>

            <motion.p variants={fadeUp} className="text-gray-500 text-lg leading-relaxed max-w-lg">
              Más de 20 años conectando personas con los mejores vehículos del mercado. Financiación a medida, atención sin igual.
            </motion.p>

            <motion.div variants={fadeUp} className="flex flex-wrap gap-4 mt-2">
              <motion.button whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.97 }}
                onClick={() => scrollTo("vehículos")}
                className="bg-gradient-to-r from-blue-600 to-blue-700 text-white font-bold px-8 py-4 rounded-xl hover:from-blue-500 hover:to-blue-600 transition-all shadow-xl shadow-blue-200 flex items-center gap-2">
                Ver vehículos <ChevronRight size={18} />
              </motion.button>
              <motion.button whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.97 }}
                onClick={() => scrollTo("contacto")}
                className="border-2 border-gray-200 text-gray-700 font-bold px-8 py-4 rounded-xl hover:border-blue-300 hover:text-blue-600 transition-all flex items-center gap-2">
                <Phone size={16} /> Contactar asesor
              </motion.button>
            </motion.div>

            <motion.div variants={fadeUp} className="flex items-center gap-6 pt-4">
              {["+2.500 vehículos", "98% satisfacción", "Garantía oficial"].map((t) => (
                <div key={t} className="flex items-center gap-1.5 text-xs text-gray-500">
                  <CheckCircle size={13} className="text-blue-500" />
                  {t}
                </div>
              ))}
            </motion.div>
          </motion.div>

          <motion.div initial={{ opacity: 0, x: 60, scale: 0.95 }} animate={{ opacity: 1, x: 0, scale: 1 }} transition={{ duration: 0.9, ease: "easeOut", delay: 0.2 }}
            className="relative hidden lg:block">
            <div className="absolute inset-0 bg-blue-400/20 rounded-3xl blur-3xl scale-90" />
            <div className="relative rounded-3xl overflow-hidden border border-gray-200 shadow-2xl shadow-blue-100/60">
              <img src="https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?w=900&q=85" alt="Vehículo deportivo premium"
                className="w-full h-[480px] object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-gray-900/30 via-transparent to-transparent" />
            </div>
            <motion.div animate={{ y: [0, -8, 0] }} transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -bottom-5 -left-8 bg-white border border-gray-200 rounded-2xl px-5 py-4 shadow-xl">
              <p className="text-xs text-gray-400 font-medium">Precio desde</p>
              <p className="text-2xl font-black text-gray-900">USD <span className="text-blue-600">38.700</span></p>
            </motion.div>
          </motion.div>
        </div>

        <motion.div animate={{ y: [0, 8, 0] }} transition={{ duration: 2, repeat: Infinity }} className="absolute bottom-8 left-1/2 -translate-x-1/2">
          <div className="w-px h-10 bg-gradient-to-b from-transparent to-blue-500" />
        </motion.div>
      </section>

      {/* ── STATS ──────────────────────────────────────────────────────────── */}
      <section className="py-20 bg-gray-50 border-y border-gray-100">
        <div className="max-w-7xl mx-auto px-6">
          <AnimatedSection className="grid grid-cols-2 lg:grid-cols-4 gap-5">
            {STATS.map(({ icon: Icon, value, label }) => (
              <motion.div key={label} variants={fadeUp}
                className="bg-white border border-gray-200 rounded-2xl p-6 text-center hover:border-blue-300 hover:shadow-md hover:shadow-blue-50 transition-all duration-300 group">
                <div className="w-12 h-12 bg-blue-50 rounded-xl flex items-center justify-center mx-auto mb-4 group-hover:bg-blue-100 transition-colors">
                  <Icon size={22} className="text-blue-600" />
                </div>
                <p className="text-3xl font-black text-gray-900 mb-1">{value}</p>
                <p className="text-sm text-gray-500 font-medium">{label}</p>
              </motion.div>
            ))}
          </AnimatedSection>
        </div>
      </section>

      {/* ── NOSOTROS ───────────────────────────────────────────────────────── */}
      <section id="nosotros" className="py-28 relative overflow-hidden bg-white">
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-blue-50/80 rounded-full blur-[140px]" />
        <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-16 items-center">
          <AnimatedSection>
            <motion.div variants={fadeIn} className="relative rounded-3xl overflow-hidden border border-gray-200 shadow-xl shadow-gray-100">
              <img src="https://images.unsplash.com/photo-1568605117036-5fe5e7bab0b7?w=800&q=80" alt="Concesionaria Apex Motors"
                className="w-full h-[500px] object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-gray-900/40 to-transparent" />
              <div className="absolute bottom-6 left-6 right-6">
                <div className="bg-white/90 backdrop-blur-xl border border-gray-200 rounded-2xl px-5 py-4 shadow-lg">
                  <p className="text-gray-900 font-bold text-lg">Apex Motors</p>
                  <p className="text-gray-500 text-sm">Concesionaria oficial · Neuquén, Argentina</p>
                </div>
              </div>
            </motion.div>
          </AnimatedSection>

          <AnimatedSection className="flex flex-col gap-7">
            <motion.div variants={fadeUp}>
              <span className="text-blue-600 text-sm font-bold uppercase tracking-widest">Nuestra historia</span>
              <h2 className="text-4xl md:text-5xl font-black mt-3 leading-tight text-gray-900">Más de dos décadas <span className="text-blue-600">en el camino</span></h2>
            </motion.div>
            <motion.p variants={fadeUp} className="text-gray-500 leading-relaxed text-base">
              Desde 2004, Apex Motors es sinónimo de confianza y excelencia en el mercado automotor patagónico. Nacimos con la misión de acercar los mejores vehículos a las familias y empresas de la región, con un servicio que va más allá de la venta.
            </motion.p>
            <motion.div variants={fadeUp} className="grid grid-cols-2 gap-4">
              {[
                { title: "Misión", desc: "Brindar la mejor experiencia de compra vehicular con transparencia y profesionalismo." },
                { title: "Visión", desc: "Ser la concesionaria de referencia en toda la Patagonia para 2030." },
                { title: "Integridad", desc: "Honestidad y transparencia en cada operación." },
                { title: "Excelencia", desc: "Estándares de calidad que superan las expectativas." },
              ].map(({ title, desc }) => (
                <div key={title} className="bg-blue-50 border border-blue-100 rounded-xl p-4 hover:border-blue-300 transition-all">
                  <p className="text-blue-600 font-bold text-sm mb-1.5">{title}</p>
                  <p className="text-gray-500 text-xs leading-relaxed">{desc}</p>
                </div>
              ))}
            </motion.div>
            <motion.button variants={fadeUp} whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.97 }}
              onClick={() => scrollTo("contacto")}
              className="bg-gradient-to-r from-blue-600 to-blue-700 text-white font-bold px-7 py-3.5 rounded-xl w-fit flex items-center gap-2 hover:from-blue-500 hover:to-blue-600 transition-all shadow-lg shadow-blue-200">
              Conocenos <ChevronRight size={17} />
            </motion.button>
          </AnimatedSection>
        </div>
      </section>

      {/* ── VEHICLES ───────────────────────────────────────────────────────── */}
      <section id="vehículos" className="py-28 relative bg-gray-50">
        <div className="max-w-7xl mx-auto px-6">
          <AnimatedSection className="text-center mb-14">
            <motion.div variants={fadeUp}>
              <span className="text-blue-600 text-sm font-bold uppercase tracking-widest">Catálogo</span>
              <h2 className="text-4xl md:text-5xl font-black mt-3 text-gray-900">Vehículos <span className="text-blue-600">destacados</span></h2>
              <p className="text-gray-500 mt-4 max-w-xl mx-auto">Explorá nuestra selección de vehículos premium, todos con certificación y garantía oficial.</p>
            </motion.div>
          </AnimatedSection>

          <AnimatedSection className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {VEHICLES.map((v) => (
              <motion.div key={v.id} variants={fadeUp}
                className="bg-white border border-gray-200 rounded-2xl overflow-hidden group hover:border-blue-300 hover:shadow-lg hover:shadow-blue-50 transition-all duration-300 hover:-translate-y-1">
                <div className="relative overflow-hidden h-44">
                  <img src={v.image} alt={`${v.brand} ${v.model}`} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                  <div className="absolute inset-0 bg-gradient-to-t from-gray-900/60 via-gray-900/10 to-transparent" />
                  <div className="absolute top-3 left-3">
                    <span className="bg-blue-600 text-white text-xs font-bold px-2.5 py-1 rounded-lg">{v.brand}</span>
                  </div>
                  <div className="absolute top-3 right-3">
                    <span className="bg-white/90 text-gray-700 text-xs font-semibold px-2.5 py-1 rounded-lg">{v.year}</span>
                  </div>
                </div>
                <div className="p-5">
                  <h3 className="font-black text-gray-900 text-base mb-0.5">{v.model}</h3>
                  <p className="text-blue-600 font-black text-xl mb-4">{v.price}</p>
                  <div className="grid grid-cols-2 gap-2 mb-4 text-xs text-gray-500">
                    <div className="flex items-center gap-1.5"><Fuel size={12} className="text-blue-500" />{v.fuel}</div>
                    <div className="flex items-center gap-1.5"><Settings size={12} className="text-blue-500" />{v.transmission}</div>
                    <div className="flex items-center gap-1.5"><Gauge size={12} className="text-blue-500" />{v.km}</div>
                    <div className="flex items-center gap-1.5"><Calendar size={12} className="text-blue-500" />{v.year}</div>
                  </div>
                  {/* ← opens the modal */}
                  <button onClick={() => setSelectedVehicle(v)}
                    className="w-full bg-gray-50 hover:bg-blue-600 border border-gray-200 hover:border-blue-600 text-gray-700 hover:text-white text-sm font-semibold py-2.5 rounded-xl transition-all duration-300 flex items-center justify-center gap-2">
                    Ver Detalles <ChevronRight size={15} />
                  </button>
                </div>
              </motion.div>
            ))}
          </AnimatedSection>
        </div>
      </section>

      {/* ── PLANS ──────────────────────────────────────────────────────────── */}
      <section id="planes" className="py-28 relative overflow-hidden bg-white">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] bg-blue-50 rounded-full blur-[120px]" />
        <div className="max-w-7xl mx-auto px-6">
          <AnimatedSection className="text-center mb-14">
            <motion.div variants={fadeUp}>
              <span className="text-blue-600 text-sm font-bold uppercase tracking-widest">Financiación</span>
              <h2 className="text-4xl md:text-5xl font-black mt-3 text-gray-900">Planes a tu <span className="text-blue-600">medida</span></h2>
              <p className="text-gray-500 mt-4 max-w-xl mx-auto">Elegí el plan que mejor se adapte a tu situación y llevate tu vehículo hoy.</p>
            </motion.div>
          </AnimatedSection>

          <AnimatedSection className="grid md:grid-cols-3 gap-6 items-stretch">
            {PLANS.map((plan) => (
              <motion.div key={plan.id} variants={fadeUp}
                className={`relative rounded-2xl p-7 border flex flex-col gap-5 transition-all duration-300 ${
                  plan.highlight
                    ? "bg-gradient-to-b from-blue-600 to-blue-700 border-blue-500 shadow-2xl shadow-blue-200 scale-[1.02] text-white"
                    : "bg-white border-gray-200 hover:border-blue-300 hover:shadow-md hover:shadow-blue-50"
                }`}>
                {plan.badge && (
                  <div className="absolute -top-3.5 left-1/2 -translate-x-1/2">
                    <span className="bg-white text-blue-600 text-xs font-bold px-4 py-1.5 rounded-full shadow-lg border border-blue-100">
                      {plan.badge}
                    </span>
                  </div>
                )}
                <div>
                  <p className={`text-xs font-bold uppercase tracking-widest ${plan.highlight ? "text-blue-200" : "text-blue-600"}`}>{plan.subtitle}</p>
                  <h3 className={`text-2xl font-black mt-1 ${plan.highlight ? "text-white" : "text-gray-900"}`}>{plan.title}</h3>
                  <p className={`text-sm mt-3 leading-relaxed ${plan.highlight ? "text-blue-100" : "text-gray-500"}`}>{plan.description}</p>
                </div>
                <ul className="flex flex-col gap-2.5 flex-1">
                  {plan.benefits.map((b) => (
                    <li key={b} className={`flex items-start gap-2.5 text-sm ${plan.highlight ? "text-blue-50" : "text-gray-600"}`}>
                      <CheckCircle size={15} className={`shrink-0 mt-0.5 ${plan.highlight ? "text-blue-200" : "text-blue-500"}`} />
                      {b}
                    </li>
                  ))}
                </ul>
                <button onClick={() => scrollTo("contacto")}
                  className={`w-full font-bold py-3.5 rounded-xl text-sm transition-all flex items-center justify-center gap-2 ${
                    plan.highlight
                      ? "bg-white text-blue-600 hover:bg-blue-50 shadow-lg"
                      : "bg-blue-600 text-white hover:bg-blue-700 border border-blue-600"
                  }`}>
                  {plan.cta} <ChevronRight size={16} />
                </button>
              </motion.div>
            ))}
          </AnimatedSection>
        </div>
      </section>

      {/* ── SERVICES ───────────────────────────────────────────────────────── */}
      <section id="servicios" className="py-28 relative bg-gray-50">
        <div className="max-w-7xl mx-auto px-6">
          <AnimatedSection className="text-center mb-14">
            <motion.div variants={fadeUp}>
              <span className="text-blue-600 text-sm font-bold uppercase tracking-widest">Lo que hacemos</span>
              <h2 className="text-4xl md:text-5xl font-black mt-3 text-gray-900">Nuestros <span className="text-blue-600">servicios</span></h2>
            </motion.div>
          </AnimatedSection>

          <AnimatedSection className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {SERVICES.map(({ icon: Icon, label }) => (
              <motion.div key={label} variants={fadeUp}
                className="bg-white border border-gray-200 rounded-2xl p-6 text-center group hover:border-blue-300 hover:shadow-md hover:shadow-blue-50 transition-all duration-300 cursor-default hover:-translate-y-1">
                <div className="w-12 h-12 bg-blue-50 rounded-xl flex items-center justify-center mx-auto mb-4 group-hover:bg-blue-100 transition-colors">
                  <Icon size={22} className="text-blue-600" />
                </div>
                <p className="text-sm font-semibold text-gray-700 group-hover:text-blue-600 transition-colors">{label}</p>
              </motion.div>
            ))}
          </AnimatedSection>
        </div>
      </section>

      {/* ── WHY US ─────────────────────────────────────────────────────────── */}
      <section className="py-28 relative overflow-hidden bg-white">
        <div className="absolute left-0 top-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-blue-50 rounded-full blur-[120px]" />
        <div className="max-w-7xl mx-auto px-6">
          <AnimatedSection className="text-center mb-14">
            <motion.div variants={fadeUp}>
              <span className="text-blue-600 text-sm font-bold uppercase tracking-widest">Ventajas</span>
              <h2 className="text-4xl md:text-5xl font-black mt-3 text-gray-900">¿Por qué <span className="text-blue-600">elegirnos?</span></h2>
            </motion.div>
          </AnimatedSection>

          <AnimatedSection className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {WHY_US.map(({ icon: Icon, title, desc }) => (
              <motion.div key={title} variants={fadeUp}
                className="bg-white border border-gray-200 rounded-2xl p-6 group hover:border-blue-300 hover:shadow-md hover:shadow-blue-50 transition-all duration-300 flex gap-5 items-start">
                <div className="w-12 h-12 bg-blue-50 rounded-xl flex items-center justify-center shrink-0 group-hover:bg-blue-100 transition-colors">
                  <Icon size={22} className="text-blue-600" />
                </div>
                <div>
                  <h3 className="font-bold text-gray-900 mb-1.5">{title}</h3>
                  <p className="text-gray-500 text-sm leading-relaxed">{desc}</p>
                </div>
              </motion.div>
            ))}
          </AnimatedSection>
        </div>
      </section>

      {/* ── TESTIMONIALS ───────────────────────────────────────────────────── */}
      <section id="testimonios" className="py-28 relative bg-gray-50">
        <div className="absolute right-0 top-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-blue-50 rounded-full blur-[120px]" />
        <div className="max-w-7xl mx-auto px-6">
          <AnimatedSection className="text-center mb-14">
            <motion.div variants={fadeUp}>
              <span className="text-blue-600 text-sm font-bold uppercase tracking-widest">Opiniones</span>
              <h2 className="text-4xl md:text-5xl font-black mt-3 text-gray-900">Lo que dicen <span className="text-blue-600">nuestros clientes</span></h2>
            </motion.div>
          </AnimatedSection>

          <div className="relative">
            <AnimatePresence mode="wait">
              <motion.div key={activeTestimonial} initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -30 }} transition={{ duration: 0.45 }}
                className="max-w-3xl mx-auto bg-white border border-gray-200 rounded-3xl p-10 text-center shadow-lg shadow-gray-100">
                <img src={TESTIMONIALS[activeTestimonial].avatar} alt={TESTIMONIALS[activeTestimonial].name}
                  className="w-20 h-20 rounded-full border-2 border-blue-400 mx-auto mb-5 object-cover shadow-md" />
                <div className="flex justify-center gap-1 mb-5">
                  {Array.from({ length: TESTIMONIALS[activeTestimonial].rating }).map((_, i) => (
                    <Star key={i} size={18} fill="#2563eb" className="text-blue-600" />
                  ))}
                </div>
                <p className="text-gray-600 text-lg leading-relaxed italic mb-6">"{TESTIMONIALS[activeTestimonial].comment}"</p>
                <p className="text-gray-900 font-bold text-base">{TESTIMONIALS[activeTestimonial].name}</p>
                <p className="text-gray-400 text-sm">{TESTIMONIALS[activeTestimonial].role}</p>
              </motion.div>
            </AnimatePresence>

            <div className="flex justify-center gap-3 mt-8">
              <button onClick={() => setActiveTestimonial((p) => (p - 1 + TESTIMONIALS.length) % TESTIMONIALS.length)}
                className="w-10 h-10 bg-white border border-gray-200 rounded-full flex items-center justify-center hover:bg-blue-600 hover:border-blue-600 hover:text-white text-gray-600 transition-all">
                <ChevronLeft size={18} />
              </button>
              {TESTIMONIALS.map((_, i) => (
                <button key={i} onClick={() => setActiveTestimonial(i)}
                  className={`w-2.5 h-2.5 rounded-full transition-all self-center ${i === activeTestimonial ? "bg-blue-600 scale-125" : "bg-gray-300 hover:bg-gray-400"}`} />
              ))}
              <button onClick={() => setActiveTestimonial((p) => (p + 1) % TESTIMONIALS.length)}
                className="w-10 h-10 bg-white border border-gray-200 rounded-full flex items-center justify-center hover:bg-blue-600 hover:border-blue-600 hover:text-white text-gray-600 transition-all">
                <ChevronRight size={18} />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* ── BRANDS ─────────────────────────────────────────────────────────── */}
      <section className="py-20 border-t border-gray-100 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <AnimatedSection className="text-center mb-10">
            <motion.div variants={fadeUp}>
              <span className="text-blue-600 text-sm font-bold uppercase tracking-widest">Marcas oficiales</span>
              <h2 className="text-3xl font-black mt-2 text-gray-900">Representantes <span className="text-blue-600">autorizados</span></h2>
            </motion.div>
          </AnimatedSection>
          <AnimatedSection className="grid grid-cols-3 sm:grid-cols-5 lg:grid-cols-7 gap-3">
            {BRANDS.map((brand) => (
              <motion.div key={brand} variants={fadeUp}
                className="bg-gray-50 border border-gray-200 rounded-xl py-4 px-3 text-center hover:border-blue-300 hover:bg-blue-50 transition-all group cursor-default">
                <p className="text-xs font-bold text-gray-500 group-hover:text-blue-600 transition-colors truncate">{brand}</p>
              </motion.div>
            ))}
          </AnimatedSection>
        </div>
      </section>

      {/* ── CONTACT ────────────────────────────────────────────────────────── */}
      <section id="contacto" className="py-28 relative overflow-hidden bg-gray-50">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-blue-50/30 to-transparent" />
        <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-16">
          <AnimatedSection className="flex flex-col gap-6">
            <motion.div variants={fadeUp}>
              <span className="text-blue-600 text-sm font-bold uppercase tracking-widest">Contacto</span>
              <h2 className="text-4xl md:text-5xl font-black mt-3 text-gray-900">Hablemos sobre <span className="text-blue-600">tu próximo auto</span></h2>
              <p className="text-gray-500 mt-4 leading-relaxed">Completá el formulario y un asesor se comunicará con vos en menos de 24 horas.</p>
            </motion.div>

            <motion.div variants={fadeUp} className="bg-white border border-gray-200 rounded-2xl p-7 shadow-sm">
              <div className="grid sm:grid-cols-2 gap-4 mb-4">
                {[
                  { name: "nombre", placeholder: "Nombre", icon: Users },
                  { name: "apellido", placeholder: "Apellido", icon: Users },
                  { name: "email", placeholder: "Email", icon: Mail, type: "email" },
                  { name: "telefono", placeholder: "Teléfono", icon: Phone },
                ].map(({ name, placeholder, icon: Icon, type = "text" }) => (
                  <div key={name} className="relative">
                    <Icon size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
                    <input type={type} name={name} placeholder={placeholder} value={formData[name]} onChange={handleChange}
                      className="w-full bg-gray-50 border border-gray-200 text-gray-900 placeholder-gray-400 text-sm rounded-xl px-4 py-3 pl-10 focus:outline-none focus:border-blue-400 focus:bg-white transition-all" />
                  </div>
                ))}
              </div>

              <div className="relative mb-4">
                <Car size={15} className="absolute left-3.5 top-3.5 text-gray-400" />
                <select name="vehiculo" value={formData.vehiculo} onChange={handleChange}
                  className="w-full bg-gray-50 border border-gray-200 text-gray-500 text-sm rounded-xl px-4 py-3 pl-10 focus:outline-none focus:border-blue-400 transition-all appearance-none">
                  <option value="">Vehículo de interés</option>
                  {VEHICLES.map((v) => <option key={v.id} value={`${v.brand} ${v.model}`}>{v.brand} {v.model}</option>)}
                </select>
                {/* Small note when a vehicle is pre-selected */}
                {formData.vehiculo && (
                  <p className="text-xs text-blue-600 font-medium mt-1.5 flex items-center gap-1">
                    <CheckCircle size={11} /> Vehículo pre-seleccionado desde el catálogo
                  </p>
                )}
              </div>

              <div className="relative mb-5">
                <MessageCircle size={15} className="absolute left-3.5 top-3.5 text-gray-400" />
                <textarea name="mensaje" placeholder="Tu mensaje..." rows={4} value={formData.mensaje} onChange={handleChange}
                  className="w-full bg-gray-50 border border-gray-200 text-gray-900 placeholder-gray-400 text-sm rounded-xl px-4 py-3 pl-10 focus:outline-none focus:border-blue-400 focus:bg-white transition-all resize-none" />
              </div>

              <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}
                className="w-full bg-gradient-to-r from-blue-600 to-blue-700 text-white font-bold py-4 rounded-xl hover:from-blue-500 hover:to-blue-600 transition-all shadow-xl shadow-blue-200 flex items-center justify-center gap-2">
                Enviar Consulta <ChevronRight size={18} />
              </motion.button>
            </motion.div>
          </AnimatedSection>

          <AnimatedSection className="flex flex-col gap-6">
            <motion.div variants={fadeUp} className="grid sm:grid-cols-2 gap-4">
              {[
                { icon: MapPin, title: "Dirección", value: "Av. Argentina 1200, Neuquén Capital" },
                { icon: Phone, title: "Teléfono", value: "+54 299 450-0000" },
                { icon: MessageCircle, title: "WhatsApp", value: "+54 299 450-0001" },
                { icon: Mail, title: "Email", value: "info@apexmotors.com.ar" },
                { icon: Clock, title: "Horario", value: "Lun–Sáb: 9:00–18:00 hs" },
              ].map(({ icon: Icon, title, value }) => (
                <div key={title} className="bg-white border border-gray-200 rounded-xl p-4 flex items-start gap-3 hover:border-blue-300 transition-all shadow-sm">
                  <div className="w-9 h-9 bg-blue-50 rounded-lg flex items-center justify-center shrink-0">
                    <Icon size={16} className="text-blue-600" />
                  </div>
                  <div>
                    <p className="text-xs text-gray-400 font-semibold">{title}</p>
                    <p className="text-sm text-gray-700 font-medium mt-0.5">{value}</p>
                  </div>
                </div>
              ))}
            </motion.div>

            <motion.div variants={fadeUp} className="rounded-2xl overflow-hidden border border-gray-200 flex-1 min-h-[250px] shadow-sm">
              <iframe
                title="Apex Motors Ubicación"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3006.3752874!2d-68.9984!3d-38.9516!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x960a336c203a8e7b%3A0xb4ab2be4c5617a6a!2sNeuqu%C3%A9n!5e0!3m2!1ses!2sar!4v1700000000000"
                width="100%" height="100%" style={{ border: 0, minHeight: 250 }} allowFullScreen="" loading="lazy" referrerPolicy="no-referrer-when-downgrade"
              />
            </motion.div>
          </AnimatedSection>
        </div>
      </section>

      {/* ── FOOTER ─────────────────────────────────────────────────────────── */}
      <footer className="bg-gray-900 text-white pt-16 pb-8">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
            <div className="flex flex-col gap-4">
              <div className="flex items-center gap-2 cursor-pointer" onClick={() => scrollTo("inicio")}>
                <div className="w-9 h-9 bg-gradient-to-br from-blue-500 to-blue-700 rounded-lg flex items-center justify-center">
                  <Car size={18} className="text-white" />
                </div>
                <span className="text-xl font-black">APEX<span className="text-blue-400">MOTORS</span></span>
              </div>
              <p className="text-gray-400 text-sm leading-relaxed">Tu concesionaria de confianza en el corazón de la Patagonia.</p>
              <div className="flex gap-3 mt-1">
                {[Share2, AtSign, Send, Play].map((Icon, i) => (
                  <a key={i} href="#" className="w-9 h-9 bg-white/5 border border-white/10 rounded-lg flex items-center justify-center hover:bg-blue-600 hover:border-blue-600 transition-all">
                    <Icon size={15} />
                  </a>
                ))}
              </div>
            </div>

            <div>
              <h4 className="text-sm font-bold text-white mb-5 uppercase tracking-widest">Navegación</h4>
              <ul className="flex flex-col gap-2.5">
                {NAV_LINKS.map((link) => (
                  <li key={link}>
                    <button onClick={() => scrollTo(link.toLowerCase())} className="text-gray-400 hover:text-blue-400 text-sm transition-colors">
                      {link}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="text-sm font-bold text-white mb-5 uppercase tracking-widest">Servicios</h4>
              <ul className="flex flex-col gap-2.5">
                {SERVICES.map(({ label }) => (
                  <li key={label} className="text-gray-400 text-sm">{label}</li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="text-sm font-bold text-white mb-5 uppercase tracking-widest">Contacto</h4>
              <ul className="flex flex-col gap-3">
                <li className="flex items-start gap-2.5 text-sm text-gray-400"><MapPin size={14} className="text-blue-400 mt-0.5 shrink-0" />Av. Argentina 1200, Neuquén</li>
                <li className="flex items-center gap-2.5 text-sm text-gray-400"><Phone size={14} className="text-blue-400 shrink-0" />+54 299 450-0000</li>
                <li className="flex items-center gap-2.5 text-sm text-gray-400"><Mail size={14} className="text-blue-400 shrink-0" />info@apexmotors.com.ar</li>
                <li className="flex items-center gap-2.5 text-sm text-gray-400"><Clock size={14} className="text-blue-400 shrink-0" />Lun–Sáb: 9:00–18:00</li>
              </ul>
            </div>
          </div>

          <div className="border-t border-white/10 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3">
            <p className="text-gray-500 text-xs">© {new Date().getFullYear()} Apex Motors. Todos los derechos reservados.</p>
            <p className="text-gray-600 text-xs">Diseñado con ♥ en Neuquén, Argentina</p>
          </div>
        </div>
      </footer>

    </div>
  );
}