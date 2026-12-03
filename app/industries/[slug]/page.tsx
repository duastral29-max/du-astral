import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import { notFound } from 'next/navigation';

interface IndustryDetail {
  slug: string;
  id: string;
  name: string;
  seoTitle: string;
  seoDescription: string;
  img: string;
  heroTagline: string;
  overview: string;
  scope: string[];
  standards: string[];
}

const industriesData: IndustryDetail[] = [
  {
    slug: 'cement-mineral-processing',
    id: '01',
    name: 'Cement & Mineral Processing',
    seoTitle: 'Cement Plant Mechanical Erection & Shutdown Contractors India',
    seoDescription:
      'DU-Astral specializes in cement plant mechanical erection, rotary kilns, VRMs, ball mills, clinker coolers, preheater towers, and 24/7 shutdown maintenance across India.',
    img: '/svc-cement.png',
    heroTagline: 'Rotary Kilns, Vertical Roller Mills, Preheater Towers & 24/7 Turnarounds',
    overview:
      'DU-Astral Construction & Maintenance Pvt Ltd delivers end-to-end mechanical erection, precision laser alignment, plant modernization, and annual or emergency shutdown execution for greenfield and brownfield cement manufacturing facilities across India.',
    scope: [
      'Rotary kiln shell alignment, tyre & roller assembly, and girth gear installation',
      'Vertical Roller Mills (VRM), Ball Mills, Raw Mills, and Clinker Coolers',
      'Multi-stage Preheater Towers, cyclones, and calciner ducting',
      'Deep bucket conveyors, crushers, apron feeders, and bag filter systems',
      'Waste Heat Recovery Plant (WHRP) mechanical integration',
      '24/7 rapid-mobilization annual and emergency shutdown overhauls',
    ],
    standards: ['IS 800 / IS 808', 'ASME Sec IX', 'AWS D1.1', 'ISO 45001 HSE'],
  },
  {
    slug: 'steel-aluminium-heavy-metals',
    id: '02',
    name: 'Steel, Aluminium & Heavy Metals',
    seoTitle: 'Steel Plant Construction, Blast Furnace & Rolling Mill Contractors',
    seoDescription:
      'Heavy-duty mechanical construction, blast furnace erection, DRI kilns, EAF, rolling mills, EOT crane girders, and industrial ducting for steel and metal plants.',
    img: '/svc-steel.png',
    heroTagline: 'Blast Furnaces, DRI Kilns, EAF, Rolling Mills & Heavy Crane Girders',
    overview:
      'We execute heavy-duty mechanical construction, precision equipment positioning, and structural steel erection for integrated steel mills, sponge iron (DRI) plants, aluminium smelters, and metal processing complexes.',
    scope: [
      'Blast Furnace, Direct Reduced Iron (DRI) kiln, and Electric Arc Furnace (EAF) erection',
      'Continuous Casting Machines (CCM) and ladle turret positioning',
      'Rebar & wire rod rolling mill assembly, heavy drive gearboxes, and tilt tables',
      'High-tonnage EOT crane girders, furnace sheds, and structural frames',
      'High-capacity industrial air/gas ducting, cooling water headers, and exhaust stacks',
      'Shutdown maintenance and refractory/mechanical turnaround support',
    ],
    standards: ['IS 800 / AISC', 'ASME B31.3', 'AWS D1.1', '100% NDT (RT/UT/MPT)'],
  },
  {
    slug: 'oil-refineries-petrochemicals',
    id: '03',
    name: 'Oil Refineries & Petrochemicals',
    seoTitle: 'Oil & Gas, Refinery Piping & Storage Tank Mechanical Contractors',
    seoDescription:
      'Metallic & non-metallic process piping, ASME/API storage vessels, mobile service towers, hydro-testing, and refinery turnaround maintenance across India.',
    img: '/ind-refinery.png',
    heroTagline: 'Process Piping (CS/SS/Alloy & FRP/GRP), API 650 Tanks & Turnarounds',
    overview:
      'DU-Astral provides high-integrity piping fabrication, equipment installation, storage tankage, and turnaround maintenance for oil refineries, petrochemical complexes, and chemical processing plants.',
    scope: [
      'Metallic process piping (Carbon Steel, Stainless Steel, Alloy Steel)',
      'Non-metallic piping (FRP, GRP, HDPE, PVC/CPVC, PP) for corrosive lines',
      'API 650 storage tanks, pressure vessels, and heat exchanger installation',
      'Cross-country and in-plant pipeline fabrication and erection',
      'Hydro-testing, pneumatic testing, line flushing, and chemical cleaning',
      '100% joint NDT inspections by certified 6G/TIG/MIG welders',
    ],
    standards: ['ASME B31.3', 'API 650 / 653', 'ASME Sec IX', 'ISO 9001 & 45001'],
  },
  {
    slug: 'thermal-power-captive-utilities',
    id: '04',
    name: 'Thermal Power & Captive Utilities',
    seoTitle: 'Thermal Power Plant Mechanical Erection & Boiler Piping Contractors',
    seoDescription:
      'Mechanical installation for thermal and captive power plants, boiler casings, flue gas ducting, steam turbine auxiliaries, and utility piping networks.',
    img: '/ind-power.png',
    heroTagline: 'Boiler Components, Steam Turbine Auxiliaries, Ducting & Utility Piping',
    overview:
      'We deliver precision mechanical erection, heavy ducting fabrication, and long-term O&M support for utility thermal power stations and captive industrial power plants.',
    scope: [
      'Boiler structural steel, casings, economizers, and pressure part assembly',
      'Steam turbine auxiliaries, condensers, and heavy pump installations',
      'Flue gas ducting, ESPs, baghouses, and heavy exhaust stack erection',
      'Cooling water headers, DM water, and high-integrity utility piping',
      'Routine, predictive, and breakdown Operation & Maintenance (O&M)',
    ],
    standards: ['IBR / ASME', 'IS 800', 'AWS D1.1', 'ISO 45001'],
  },
  {
    slug: 'wind-renewable-energy',
    id: '05',
    name: 'Wind & Renewable Energy',
    seoTitle: 'Wind Turbine Erection (WTG) & Renewable Energy BOP Contractors',
    seoDescription:
      'Utility-scale Wind Turbine Generator (WTG) erection, hybrid concrete towers, Waste Heat Recovery Plants (WHRP), and mechanical Balance-of-Plant packages.',
    img: '/svc-renewable.png',
    heroTagline: 'WTG Erection, Hybrid Concrete Towers, WHRP & Mechanical BOP',
    overview:
      'Our heavy-lift rigging and mechanical assembly teams execute utility-scale onshore wind farm installations and industrial Waste Heat Recovery Plants (WHRP) with strict torque and safety compliance.',
    scope: [
      'Complete Wind Turbine Generator (WTG) nacelle, hub, rotor, and tower erection',
      'Hybrid concrete tower segment alignment, jointing, and post-tensioning',
      'Waste Heat Recovery Plant (WHRP) boiler and heat exchanger installation',
      'Mechanical Balance-of-Plant (BOP), hydraulic power packs, and lube oil piping',
      'Heavy crane mobilization and engineered lift execution',
    ],
    standards: ['IEC / OEM Specs', 'Torque-Controlled', 'ISO 45001', 'Zero-LTI Rigging'],
  },
  {
    slug: 'process-industries',
    id: '06',
    name: 'Process Industries (Sugar, Fertilizer & MDF)',
    seoTitle: 'Sugar, Fertilizer & MDF Process Plant Mechanical Contractors',
    seoDescription:
      'Specialized vessel assembly, digester domes, storage tanks, corrosive FRP/HDPE piping, and O&M contracts for sugar, fertilizer, and MDF plants.',
    img: '/svc-piping.png',
    bullets: undefined,
    heroTagline: 'Vessels, Digester Domes, Corrosive Piping & Continuous Plant O&M',
    overview:
      'We support continuous process industries—including sugar mills, fertilizer complexes, and MDF board plants—with custom vessel erection, corrosive piping networks, and long-term O&M.',
    scope: [
      'Specialized pressure vessel, reactor, and evaporator assembly',
      'Digester dome construction, silos, hoppers, and storage tank erection',
      'Corrosive non-metallic (FRP/GRP/HDPE/PP) and stainless steel piping',
      'Process equipment, mill drives, and material handling conveyors',
      'Preventive, predictive, and breakdown O&M contracts',
    ],
    standards: ['ASME / API', 'IS 800', 'SA 2.5 Blasting', 'ISO 9001 & 45001'],
  },
  {
    slug: 'water-environmental-infrastructure',
    id: '07',
    name: 'Water & Environmental Infrastructure',
    seoTitle: 'Water & Environmental Infrastructure | STP, ETP & RO Plant Contractors',
    seoDescription:
      'Turnkey supply, installation, and maintenance for Sewage Treatment Plants (STP), Effluent Treatment Plants (ETP), Reverse Osmosis (RO) units, industrial pumps, and heat exchangers.',
    img: '/svc-piping.png',
    heroTagline: 'STP, ETP, Reverse Osmosis (RO), Industrial Pumping & Heat Exchangers',
    overview:
      'DU-Astral delivers turnkey mechanical supply, installation, integration, and long-term O&M for industrial water and wastewater treatment facilities, pumping stations, filtration systems, and thermal exchange units.',
    scope: [
      'Sewage Treatment Plants (STP) & Effluent Treatment Plants (ETP)',
      'Reverse Osmosis (RO) & demineralization units',
      'Industrial pumping stations & multi-grade filtration skids',
      'Heat exchangers, chemical dosing, and piping networks',
      'Preventive, predictive, and breakdown O&M support',
    ],
    standards: ['CPHEEO / PCB', 'ASME / API', 'ISO 9001 & 45001', '24/7 O&M'],
  },
] as IndustryDetail[];

export function generateStaticParams() {
  return industriesData.map((ind) => ({ slug: ind.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const ind = industriesData.find((item) => item.slug === slug);
  if (!ind) return { title: 'Industry Not Found' };
  return {
    title: ind.seoTitle,
    description: ind.seoDescription,
  };
}

export default async function IndustryDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const ind = industriesData.find((item) => item.slug === slug);
  if (!ind) notFound();

  return (
    <>
      {/* ── HERO ── */}
      <header className="relative min-h-[65vh] flex items-center overflow-hidden bg-[#0a0a0a] pt-24">
        <div className="absolute inset-0 z-0">
          <Image src={ind.img} alt={ind.name} fill className="object-cover opacity-30" />
          <div className="absolute inset-0 bg-gradient-to-r from-black/95 via-black/75 to-black/40" />
        </div>
        <div
          className="absolute inset-0 opacity-[0.04] pointer-events-none"
          style={{
            backgroundImage: `linear-gradient(rgba(248,153,28,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(248,153,28,0.5) 1px, transparent 1px)`,
            backgroundSize: '60px 60px',
          }}
        />
        <div className="relative z-10 max-w-[1440px] mx-auto px-8 lg:px-16 w-full py-16">
          <Link
            href="/industries"
            className="inline-flex items-center gap-2 text-white/60 hover:text-[#F8991C] text-[10px] font-black tracking-[0.25em] uppercase mb-8 transition-colors"
          >
            ← ALL INDUSTRIES
          </Link>
          <div className="border-l-4 border-[#F8991C] pl-8 py-2">
            <span className="text-[#F8991C] text-[10px] font-black tracking-[0.3em] uppercase block mb-3">
              SECTOR {ind.id} / INDUSTRY EXPERTISE
            </span>
            <h1
              className="text-white font-black uppercase leading-[0.95] tracking-tight mb-5"
              style={{ fontSize: 'clamp(36px, 5vw, 68px)' }}
            >
              {ind.name}
            </h1>
            <p className="text-white/75 text-[14px] font-medium max-w-2xl leading-relaxed">
              {ind.heroTagline}
            </p>
          </div>
        </div>
      </header>

      {/* ── OVERVIEW & SCOPE ── */}
      <section className="bg-white py-24">
        <div className="max-w-[1440px] mx-auto px-8 lg:px-16 grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-5">
            <span className="text-[#F8991C] text-[10px] font-black tracking-[0.25em] uppercase block mb-4">
              SECTOR OVERVIEW
            </span>
            <h2 className="font-black uppercase text-[#111] text-[28px] leading-tight tracking-tight mb-6">
              Specialized Mechanical Execution
            </h2>
            <p className="text-[#555] text-[14px] leading-[1.85] mb-8">{ind.overview}</p>

            <div className="flex flex-wrap gap-2 mb-10">
              {ind.standards.map((std) => (
                <span
                  key={std}
                  className="text-[10px] font-black tracking-[0.12em] uppercase bg-[#FAF9F6] border border-zinc-200 px-3 py-1.5 text-[#111]"
                >
                  {std}
                </span>
              ))}
            </div>

            <Link
              href="/contact"
              className="inline-flex items-center gap-2 bg-[#F8991C] text-black font-black text-[11px] tracking-[0.2em] uppercase px-8 py-4 hover:bg-[#e08810] transition-colors"
            >
              REQUEST SECTOR PROPOSAL →
            </Link>
          </div>

          <div className="lg:col-span-7">
            <div className="bg-[#FAF9F6] border border-zinc-200 p-8 lg:p-10">
              <span className="text-[#F8991C] text-[10px] font-black tracking-[0.25em] uppercase block mb-6">
                SCOPE OF WORK &amp; DELIVERABLES
              </span>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {ind.scope.map((item, idx) => (
                  <div
                    key={idx}
                    className="bg-white border border-zinc-200 p-5 flex items-start gap-3 hover:border-[#F8991C] transition-colors"
                  >
                    <span className="text-[#F8991C] font-black text-[12px] mt-0.5">
                      0{idx + 1}
                    </span>
                    <p className="text-[#333] text-[13px] leading-relaxed font-medium">{item}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

