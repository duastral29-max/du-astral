import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';

export const metadata: Metadata = {
  title: 'Industries | DU-Astral Construction',
  description: 'Serving Cement, Steel, Refineries & Petrochemicals, Power, Renewable Energy, and Process Industries with end-to-end mechanical execution solutions.',
};

const industries = [
  {
    id: '01',
    slug: 'cement-mineral-processing',
    name: 'Cement & Mineral Processing',
    img: '/svc-cement.png',
    desc: 'Turnkey mechanical erection, rotary kiln installations, multi-stage preheater towers, vertical roller mills (VRMs), clinker grinding units, and heavy equipment alignment for greenfield plants, modernizations, capacity expansions, and 24/7 shutdown turnarounds.',
    scope: [
      'Rotary kiln & preheater tower erection',
      'Ball mills, VRMs & clinker coolers',
      'Deep bucket conveyors & crushers',
      'Waste Heat Recovery (WHRP) integration',
      'Annual & emergency shutdown overhauls',
    ],
  },
  {
    id: '02',
    slug: 'steel-aluminium-heavy-metals',
    name: 'Steel, Aluminium & Heavy Metals',
    img: '/svc-steel.png',
    desc: 'Heavy-duty mechanical construction, precision machinery positioning, blast furnace & DRI kiln erections, Electric Arc Furnaces (EAF), rebar/wire rod rolling mills, and high-capacity industrial ducting networks for integrated metal complexes.',
    scope: [
      'Blast furnace & DRI kiln erection',
      'EAF & continuous casting machines',
      'Rebar & wire rod rolling mill assembly',
      'EOT crane girders & heavy structures',
      'High-capacity air/gas ducting & stacks',
    ],
  },
  {
    id: '03',
    slug: 'wind-renewable-energy',
    name: 'Wind & Renewable Energy',
    img: '/svc-renewable.png',
    desc: 'Heavy-lift crane rigging, torque-controlled assembly, and mechanical erection of utility-scale Wind Turbine Generators (WTGs), hybrid concrete towers, Waste Heat Recovery Systems (WHRP), and mechanical balance-of-plant (BOP) packages.',
    scope: [
      'WTG nacelle, hub & rotor erection',
      'Hybrid concrete tower post-tensioning',
      'Waste Heat Recovery Plants (WHRP)',
      'Hydraulic & lube oil BOP systems',
      'Utility-scale wind farm mobilization',
    ],
  },
  {
    id: '04',
    slug: 'oil-refineries-petrochemicals',
    name: 'Oil Refineries & Petrochemicals',
    img: '/ind-refinery.png',
    desc: 'Shop and field fabrication of metallic (CS, SS, Alloy) and non-metallic (FRP, GRP, HDPE) process piping, mobile service tower installations, cross-country/in-plant pipelines, and API 650 storage vessel mechanical works conforming to ASME/API standards.',
    scope: [
      'Metallic & non-metallic process piping',
      'Mobile service tower installations',
      'Cross-country & in-plant pipelines',
      'API 650 storage tanks & vessels',
      '100% NDT, hydro-testing & flushing',
    ],
  },
  {
    id: '05',
    slug: 'thermal-power-captive-utilities',
    name: 'Thermal Power & Captive Utilities',
    img: '/ind-power.png',
    desc: 'Complete mechanical installation for thermal and captive power generation units—covering boiler pressure parts, heavy structural casings, flue gas ducting, steam turbine auxiliaries, cooling water headers, and utility piping networks.',
    scope: [
      'Boiler components & pressure parts',
      'Steam turbine & generator auxiliaries',
      'Flue gas ducting & exhaust stacks',
      'Cooling water & utility piping headers',
      'Long-term O&M & shutdown support',
    ],
  },
  {
    id: '06',
    slug: 'process-industries',
    name: 'Process Industries (Sugar, Fertilizer & MDF)',
    img: '/svc-piping.png',
    desc: 'Specialized pressure vessel assembly, digester dome construction, API storage tank erection, corrosive non-metallic (FRP/GRP/HDPE) piping networks, and continuous process equipment installation and O&M.',
    scope: [
      'Specialized vessel & reactor assembly',
      'Digester dome & silo construction',
      'Corrosive FRP/GRP/HDPE piping',
      'Process equipment & mill drives',
      'Preventive & breakdown O&M support',
    ],
  },
  {
    id: '07',
    slug: 'water-environmental-infrastructure',
    name: 'Water & Environmental Infrastructure',
    img: '/svc-piping.png',
    desc: 'Turnkey mechanical supply, installation, integration, and maintenance for Sewage Treatment Plants (STP), Effluent Treatment Plants (ETP), Reverse Osmosis (RO) units, industrial pumping stations, and heat exchangers.',
    scope: [
      'Sewage Treatment Plants (STP)',
      'Effluent Treatment Plants (ETP)',
      'Reverse Osmosis (RO) units',
      'Industrial pumping & filtration skids',
      'Heat exchangers & dosing systems',
    ],
  },
];

export default function IndustriesPage() {
  return (
    <>
      {/* ── PAGE HERO ── */}
      <header className="relative min-h-[70vh] flex items-center overflow-hidden bg-[#0a0a0a] pt-24">
        <div className="absolute inset-0 z-0">
          <Image src="/hero-bg.png" alt="Industries" fill className="object-cover opacity-25" />
          <div className="absolute inset-0 bg-gradient-to-r from-black/95 via-black/70 to-black/40" />
        </div>
        <div className="absolute inset-0 opacity-[0.04] pointer-events-none" style={{ backgroundImage: `linear-gradient(rgba(248,153,28,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(248,153,28,0.5) 1px, transparent 1px)`, backgroundSize: '60px 60px' }} />

        <div className="relative z-10 max-w-[1440px] mx-auto px-8 lg:px-16 w-full">
          <div className="border-l-4 border-[#F8991C] pl-8 py-4">
            <span className="text-[#F8991C] text-[10px] font-black tracking-[0.3em] uppercase block mb-4">SECTOR EXPERTISE / INDUSTRIES WE SERVE</span>
            <h1 className="text-white font-black uppercase leading-[0.92] tracking-tight" style={{ fontSize: 'clamp(48px, 7vw, 88px)' }}>
              INDUSTRIES<br />
              <span className="text-[#F8991C]">WE SERVE.</span>
            </h1>
            <p className="text-white/55 text-[13px] leading-relaxed max-w-lg mt-6">
              Decades of specialized experience across 25+ industries — delivering precision engineering where it matters most.
            </p>
          </div>
        </div>
      </header>

      {/* ── INDUSTRIES ── */}
      <section className="bg-white py-24">
        <div className="max-w-[1440px] mx-auto px-8 lg:px-16">
          <div className="space-y-6">
            {industries.map((ind, i) => (
              <div key={ind.id} className={`grid grid-cols-12 border border-[#e8e8e8] overflow-hidden group hover:border-[#F8991C] transition-colors duration-300 ${i % 2 !== 0 ? 'lg:direction-rtl' : ''}`}>
                {/* Image */}
                <div className={`col-span-12 lg:col-span-4 relative min-h-[260px] overflow-hidden ${i % 2 !== 0 ? 'lg:order-last' : ''}`}>
                  <Image src={ind.img} alt={ind.name} fill className="object-cover grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700" />
                  <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-colors" />
                  <div className="absolute top-6 left-6">
                    <span className="text-white font-black text-[11px] tracking-[0.2em] uppercase border border-white/40 px-3 py-1.5">{ind.name}</span>
                  </div>
                </div>

                {/* Content */}
                <div className="col-span-12 lg:col-span-5 p-10 flex flex-col justify-center">
                  <span className="text-[#F8991C] text-[10px] font-black tracking-[0.25em] uppercase block mb-3">SECTOR {ind.id}</span>
                  <h2 className="font-black uppercase text-[#111] text-[24px] leading-tight tracking-tight mb-5">{ind.name}</h2>
                  <p className="text-[#666] text-[13px] leading-[1.8] mb-6">{ind.desc}</p>
                  <div className="flex flex-wrap gap-6">
                    <Link href={`/industries/${ind.slug}`} className="inline-flex items-center gap-2 text-[#111] font-black text-[11px] tracking-[0.2em] uppercase border-b-2 border-[#111] pb-1 hover:text-[#F8991C] hover:border-[#F8991C] transition-colors self-start">
                      EXPLORE SECTOR
                      <svg width="14" height="10" viewBox="0 0 14 10" fill="none"><path d="M1 5h12M9 1l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/></svg>
                    </Link>
                    <Link href="/contact" className="inline-flex items-center gap-2 text-[#888] font-black text-[11px] tracking-[0.2em] uppercase border-b-2 border-transparent pb-1 hover:text-[#F8991C] transition-colors self-start">
                      ENQUIRE NOW
                    </Link>
                  </div>
                </div>

                {/* Scope */}
                <div className="col-span-12 lg:col-span-3 bg-[#f5f5f5] p-10 flex flex-col justify-center">
                  <span className="text-[10px] font-black tracking-[0.2em] uppercase text-[#aaa] block mb-5">OUR SCOPE</span>
                  <ul className="space-y-3">
                    {ind.scope.map((s) => (
                      <li key={s} className="flex items-start gap-3">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#F8991C] mt-1.5 flex-shrink-0" />
                        <span className="text-[12px] text-[#555] leading-tight">{s}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="relative overflow-hidden">
        <div className="grid grid-cols-1 lg:grid-cols-12">
          <div className="lg:col-span-5 bg-[#F8991C] p-14 flex flex-col justify-between min-h-[280px]">
            <span className="text-black/60 text-[11px] font-black tracking-[0.25em] uppercase">LET&apos;S BUILD</span>
            <div>
              <h3 className="font-black uppercase text-black leading-[1.0] tracking-tight mb-8" style={{ fontSize: 'clamp(28px, 3vw, 44px)' }}>
                SERVE YOUR<br />INDUSTRY.
              </h3>
              <Link href="/contact" className="inline-flex items-center gap-2 bg-black text-white font-black text-[11px] tracking-[0.2em] uppercase px-8 py-4 hover:bg-[#222] transition-colors">
                CONTACT US
                <svg width="14" height="10" viewBox="0 0 14 10" fill="none"><path d="M1 5h12M9 1l4 4-4 4" stroke="white" strokeWidth="1.5" strokeLinecap="round"/></svg>
              </Link>
            </div>
          </div>
          <div className="lg:col-span-7 bg-[#0D0D0D] p-14 flex flex-col justify-center min-h-[280px] relative overflow-hidden">
            <div className="absolute inset-0"><Image src="/hero-bg.png" alt="" fill className="object-cover opacity-10" /></div>
            <div className="relative z-10 max-w-sm">
              <h4 className="text-white font-black text-[17px] uppercase tracking-wide mb-3">Need a specialized EPC partner?</h4>
              <p className="text-white/50 text-[13px] leading-[1.7] mb-8">
                Our team of experts is ready to assess your project requirements and propose the right engineering solution.
              </p>
              <Link href="/contact" className="inline-flex items-center gap-2 border border-[#F8991C] text-[#F8991C] font-black text-[11px] tracking-[0.2em] uppercase px-8 py-4 hover:bg-[#F8991C] hover:text-black transition-all">
                TALK TO OUR EXPERTS
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
