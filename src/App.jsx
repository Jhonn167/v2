import { useLayoutEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Leaf, Droplets, Globe, HeartPulse, BookOpen, ChevronDown } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

function App() {
  const mainRef = useRef(null);
  const heroRef = useRef(null);
  const horizontalRef = useRef(null);
  const horizontalWrapRef = useRef(null);

  useLayoutEffect(() => {
    let ctx = gsap.context(() => {
      // Hero Animations
      const tl = gsap.timeline();
      tl.from(".hero-title", {
        y: 100,
        opacity: 0,
        duration: 1.5,
        ease: "power4.out",
        stagger: 0.2
      })
        .from(".hero-subtitle", {
          opacity: 0,
          y: 20,
          duration: 1,
          ease: "power2.out"
        }, "-=1")
        .from(".hero-icon", {
          scale: 0,
          rotation: 180,
          opacity: 0,
          duration: 1,
          ease: "back.out(1.7)"
        }, "-=0.8");

      // Hero Parallax on Scroll
      gsap.to(".hero-bg", {
        yPercent: 50,
        ease: "none",
        scrollTrigger: {
          trigger: heroRef.current,
          start: "top top",
          end: "bottom top",
          scrub: true
        }
      });

      // Unit 1: Fade Up Sections
      gsap.utils.toArray('.fade-up').forEach(section => {
        gsap.fromTo(section,
          { y: 100, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 1,
            scrollTrigger: {
              trigger: section,
              start: "top 80%",
              end: "bottom 20%",
              toggleActions: "play none none reverse"
            }
          }
        );
      });

      // Unit 2: Horizontal Scroll Smooth
      if (horizontalRef.current && horizontalWrapRef.current) {
        gsap.to(horizontalRef.current, {
          x: () => -(horizontalRef.current.scrollWidth - window.innerWidth),
          ease: "none",
          scrollTrigger: {
            trigger: horizontalWrapRef.current,
            pin: true,
            scrub: 1,
            invalidateOnRefresh: true,
            anticipatePin: 1,
            end: () => "+=" + horizontalRef.current.offsetWidth
          }
        });
      }

    }, mainRef);

    return () => ctx.revert();
  }, []);

  return (
    <main ref={mainRef} className="bg-earth-50 relative overflow-x-hidden text-earth-800">

      {/* Navigation (Fixed) */}
      <nav className="fixed w-full z-50 px-8 py-6 flex justify-between items-center mix-blend-difference text-white">
        <div className="font-display font-bold text-2xl tracking-tighter flex items-center gap-2">
          <Leaf className="w-6 h-6 text-nature-400" />
          A&S
        </div>
        <div className="hidden md:flex gap-8 font-medium text-sm tracking-wide">
          <a href="#unidades" className="hover:text-nature-400 transition-colors">Menú Principal</a>
        </div>
      </nav>

      {/* HERO SECTION */}
      <section ref={heroRef} className="relative h-screen flex items-center justify-center overflow-hidden">
        {/* Dynamic Abstract Background */}
        <div className="hero-bg absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-br from-nature-900 to-earth-900 opacity-90 z-10" />
          <img
            src="https://images.unsplash.com/photo-1511497584788-876760111969?q=80&w=2000&auto=format&fit=crop"
            alt="Forest Canopy"
            className="w-full h-full object-cover"
          />
        </div>

        <div className="relative z-10 text-center px-4 max-w-5xl mx-auto flex flex-col items-center">
          <div className="hero-icon bg-nature-500 p-4 rounded-full mb-8 text-white shadow-[0_0_40px_rgba(110,161,30,0.5)]">
            <Globe className="w-12 h-12" />
          </div>
          <h1 className="hero-title text-6xl md:text-8xl font-black text-white leading-tight mb-6">
            Ambiente & <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-nature-300 to-green-500">
              Sustentabilidad
            </span>
          </h1>
          <p className="hero-subtitle text-xl md:text-2xl text-earth-100 font-light max-w-2xl mx-auto mb-12">
            Una exploración interactiva de los principios básicos de la naturaleza y la sustentabilidad.
          </p>
          <div className="hero-subtitle animate-bounce border border-nature-400 rounded-full p-3 text-nature-300">
            <ChevronDown className="w-6 h-6" />
          </div>
        </div>
      </section>

      {/* UNIT 1: Principios Básicos de la Naturaleza */}
      <section id="unidades" className="py-32 px-4 md:px-12 max-w-7xl mx-auto">
        <div className="fade-up mb-20 text-center md:text-left flex flex-col md:flex-row gap-12 items-center">
          <div className="flex-1">
            <div className="text-nature-600 font-bold tracking-widest uppercase mb-4 text-sm flex items-center gap-2 justify-center md:justify-start">
              <span className="w-8 h-px bg-nature-600"></span> UNIDAD 1
            </div>
            <h2 className="text-5xl md:text-6xl font-black mb-8 leading-tight text-nature-950 uppercase">
              PRINCIPIOS BÁSICOS <br className="hidden md:block" />DE LA NATURALEZA
            </h2>
          </div>
          <div className="flex-1 text-lg text-earth-700 leading-relaxed bg-white p-8 rounded-3xl shadow-lg border-l-4 border-nature-500 space-y-4 text-left">
            <h3 className="font-bold text-nature-900">Introducción</h3>
            <p>
              La naturaleza funciona bajo principios físicos, químicos y biológicos que permiten mantener condiciones adecuadas para la vida. La Tierra no es un conjunto de elementos aislados, sino un sistema dinámico donde interactúan la atmósfera, la hidrosfera, la geosfera y la biosfera.
            </p>
            <p>
              Entender estos principios es fundamental, porque si no se comprende cómo funciona el sistema natural, no se puede entender cómo se altera.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative z-10">
          {/* Cap 1 */}
          <div className="fade-up bg-white p-8 rounded-3xl shadow-xl border-t-8 border-nature-500 hover:-translate-y-4 transition-transform duration-500 flex flex-col min-h-[500px]">
            <div className="w-16 h-16 bg-nature-100 rounded-2xl flex items-center justify-center mb-6 text-nature-600 shadow-inner shrink-0">
              <Globe className="w-8 h-8" />
            </div>
            <div className="text-nature-500 text-sm font-bold tracking-wider mb-2 uppercase">Capitulo 1</div>
            <h3 className="text-2xl font-black mb-6 text-nature-900 leading-tight">El planeta Tierra como ecosistema</h3>
            <div className="text-earth-600 text-sm flex-grow space-y-4">
              <p>La Tierra puede entenderse como un gran ecosistema. Es un sistema abierto en cuanto a energía, ya que recibe energía del Sol, pero prácticamente cerrado en cuanto a materia, porque los elementos se reciclan constantemente.</p>
              <p>Está formada por cuatro grandes componentes:</p>
              <p>Atmósfera: capa de gases que protege al planeta y regula la temperatura.</p>
              <p>Hidrosfera: todas las aguas del planeta.</p>
              <p>Geosfera: parte sólida de la Tierra.</p>
              <p>Biosfera: conjunto de todos los seres vivos.</p>
              <p>Estos componentes están conectados. El agua se evapora de los océanos, forma nubes en la atmósfera, cae sobre la tierra y es utilizada por los seres vivos. Nada funciona por separado.</p>
              <p>El planeta mantiene un equilibrio dinámico: siempre hay cambios, pero existen mecanismos naturales que regulan el sistema.</p>
            </div>
          </div>

          {/* Cap 2 */}
          <div className="fade-up bg-white p-8 rounded-3xl shadow-xl border-t-8 border-water-500 hover:-translate-y-4 transition-transform duration-500 md:mt-12 flex flex-col min-h-[500px]">
            <div className="w-16 h-16 bg-water-100 rounded-2xl flex items-center justify-center mb-6 text-water-600 shadow-inner shrink-0">
              <Droplets className="w-8 h-8" />
            </div>
            <div className="text-water-500 text-sm font-bold tracking-wider mb-2 uppercase">Capitulo 2</div>
            <h3 className="text-2xl font-black mb-6 text-nature-900 leading-tight">Flujo de energía y ciclos biogeoquímicos</h3>
            <div className="text-earth-600 text-sm flex-grow space-y-4">
              <p>La vida en la Tierra depende principalmente de la energía solar. Las plantas captan esa energía mediante la fotosíntesis y la transforman en energía química. Esa energía pasa a los herbívoros, luego a los carnívoros y finalmente a los descomponedores.</p>
              <p>La energía fluye en una sola dirección y disminuye en cada nivel. Por eso las cadenas alimenticias tienen forma de pirámide: hay más productores que consumidores.</p>
              <p>A diferencia de la energía, la materia sí se recicla a través de los ciclos biogeoquímicos.</p>
              <p>Ciclo del agua: evaporación, condensación y precipitación.</p>
              <p>Ciclo del carbono: intercambio entre atmósfera, seres vivos y océanos.</p>
              <p>Ciclo del nitrógeno: transformación del nitrógeno para que las plantas puedan usarlo.</p>
              <p>Estos ciclos permiten que los elementos esenciales estén disponibles continuamente. Cuando se alteran, se generan problemas ambientales como el calentamiento global o la contaminación.</p>
            </div>
          </div>

          {/* Cap 3 */}
          <div className="fade-up bg-white p-8 rounded-3xl shadow-xl border-t-8 border-orange-500 hover:-translate-y-4 transition-transform duration-500 md:mt-24 flex flex-col min-h-[500px]">
            <div className="w-16 h-16 bg-orange-100 rounded-2xl flex items-center justify-center mb-6 text-orange-600 shadow-inner shrink-0">
              <Leaf className="w-8 h-8" />
            </div>
            <div className="text-orange-500 text-sm font-bold tracking-wider mb-2 uppercase">Capitulo 3</div>
            <h3 className="text-2xl font-black mb-6 text-nature-900 leading-tight">Rol de los seres vivos en los ecosistemas</h3>
            <div className="text-earth-600 text-sm flex-grow space-y-4">
              <p>Los seres vivos cumplen funciones específicas dentro del ecosistema.</p>
              <p>Productores: generan su propio alimento.</p>
              <p>Consumidores: se alimentan de otros organismos.</p>
              <p>Descomponedores: transforman materia orgánica en nutrientes que regresan al suelo.</p>
              <p>También existen relaciones ecológicas como competencia, depredación, mutualismo y parasitismo. Estas interacciones regulan poblaciones y ayudan a mantener equilibrio.</p>
              <p>La biodiversidad es clave para la estabilidad del ecosistema. Cuanta mayor diversidad de especies exista, mayor capacidad tendrá el sistema para adaptarse a cambios.</p>
              <p>El ser humano forma parte del ecosistema, pero su capacidad de transformación es mucho mayor que la de cualquier otra especie, lo que lo convierte en un factor determinante en el equilibrio ambiental.</p>
            </div>
          </div>
        </div>
      </section>

      {/* UNIT 2: Principios de Sustentabilidad (HORIZONTAL SCROLL) */}
      <div className="text-white py-32 relative z-20">
        <div className="absolute inset-0 bg-nature-950 clip-path-slant -z-10 pointer-events-none"></div>
        <div className="px-6 md:px-12 max-w-7xl mx-auto mb-20 fade-up">
          <div className="flex flex-col md:flex-row md:items-start justify-between gap-8">
            <div className="max-w-2xl">
              <div className="text-nature-400 font-bold tracking-widest uppercase mb-4 text-sm flex items-center gap-2">
                <span className="w-8 h-px bg-nature-400"></span> UNIDAD 2
              </div>
              <h2 className="text-5xl md:text-6xl font-black leading-tight uppercase">
                PRINCIPIOS DE <br /><span className="text-nature-400">SUSTENTABILIDAD</span>
              </h2>
            </div>
            <div className="max-w-xl text-lg text-nature-100/80 leading-relaxed border-l-2 border-nature-500 pl-6 space-y-4">
              <h3 className="font-bold text-white uppercase">Introducción</h3>
              <p>El modelo de desarrollo tradicional generó crecimiento económico, pero también desigualdad y deterioro ambiental. Frente a esto surgió la necesidad de un nuevo enfoque que integrara desarrollo y cuidado del planeta.</p>
              <p>La sustentabilidad propone un equilibrio entre tres dimensiones: ambiental, social y económica.</p>
            </div>
          </div>
        </div>

        <div ref={horizontalWrapRef} className="h-screen flex items-center w-full overflow-hidden">
          <div ref={horizontalRef} className="flex relative h-full items-center w-[500vw]">

            {/* Panel 1: Cap 4 */}
            <div className="horizontal-panel w-screen shrink-0 h-full flex items-center justify-center px-6 md:px-12">
              <div className="max-w-5xl w-full flex flex-col md:flex-row gap-8 md:gap-16 items-start bg-white/5 p-8 md:p-12 rounded-[40px] backdrop-blur-md border border-white/10 shadow-2xl overflow-y-auto max-h-[85vh] custom-scrollbar">
                <div className="w-20 h-20 md:w-28 md:h-28 bg-nature-500 rounded-3xl flex items-center justify-center shrink-0 shadow-[0_0_50px_rgba(110,161,30,0.4)] md:sticky md:top-0">
                  <span className="text-4xl md:text-5xl font-black text-white">4</span>
                </div>
                <div className="flex-grow">
                  <div className="text-nature-400 font-bold uppercase tracking-widest mb-2">Capitulo 4</div>
                  <h3 className="text-3xl md:text-4xl font-black mb-6">La Agenda 21</h3>
                  <div className="text-nature-100/90 text-base md:text-lg leading-relaxed space-y-4">
                    <p>La Agenda 21 surgió en 1992 durante la Cumbre de Río. Es un plan de acción internacional para promover el desarrollo sustentable.</p>
                    <p>Propone combatir la pobreza, cambiar patrones de consumo, proteger recursos naturales y fortalecer la participación ciudadana. También impulsa planes locales para que cada comunidad diseñe estrategias sustentables.</p>
                    <p>Su importancia radica en que convierte la sustentabilidad en compromisos concretos.</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Panel 2: Cap 5 */}
            <div className="horizontal-panel w-screen shrink-0 h-full flex items-center justify-center px-6 md:px-12">
              <div className="max-w-5xl w-full flex flex-col md:flex-row gap-8 md:gap-16 items-start bg-white/5 p-8 md:p-12 rounded-[40px] backdrop-blur-md border border-white/10 shadow-2xl overflow-y-auto max-h-[85vh] custom-scrollbar">
                <div className="w-20 h-20 md:w-28 md:h-28 bg-water-500 rounded-3xl flex items-center justify-center shrink-0 shadow-[0_0_50px_rgba(14,165,233,0.4)] md:sticky md:top-0">
                  <span className="text-4xl md:text-5xl font-black text-white">5</span>
                </div>
                <div className="flex-grow">
                  <div className="text-water-400 font-bold uppercase tracking-widest mb-2">Capitulo 5</div>
                  <h3 className="text-3xl md:text-4xl font-black mb-6">La Declaración del Milenio</h3>
                  <div className="text-nature-100/90 text-base md:text-lg leading-relaxed space-y-4">
                    <p>En el año 2000 se establecieron los Objetivos de Desarrollo del Milenio, enfocados en reducir pobreza, mejorar educación y salud, promover igualdad de género y garantizar sostenibilidad ambiental.</p>
                    <p>Estos objetivos demostraron que el desarrollo no solo implica crecimiento económico, sino también justicia social y calidad de vida.</p>
                    <p>Posteriormente evolucionaron hacia los Objetivos de Desarrollo Sostenible.</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Panel 3: Cap 6 */}
            <div className="horizontal-panel w-screen shrink-0 h-full flex items-center justify-center px-6 md:px-12">
              <div className="max-w-5xl w-full flex flex-col md:flex-row gap-8 md:gap-16 items-start bg-white/5 p-8 md:p-12 rounded-[40px] backdrop-blur-md border border-white/10 shadow-2xl overflow-y-auto max-h-[85vh] custom-scrollbar">
                <div className="w-20 h-20 md:w-28 md:h-28 bg-earth-500 rounded-3xl flex items-center justify-center shrink-0 shadow-[0_0_50px_rgba(148,114,87,0.4)] md:sticky md:top-0">
                  <span className="text-4xl md:text-5xl font-black text-white">6</span>
                </div>
                <div className="flex-grow">
                  <div className="text-earth-400 font-bold uppercase tracking-widest mb-2">Capitulo 6</div>
                  <h3 className="text-3xl md:text-4xl font-black mb-6">El desarrollo sustentable</h3>
                  <div className="text-nature-100/90 text-base md:text-lg leading-relaxed space-y-4">
                    <p>El desarrollo sustentable se define como aquel que satisface las necesidades del presente sin comprometer las futuras generaciones.</p>
                    <p>Se basa en tres dimensiones:</p>
                    <p>Ambiental: proteger ecosistemas y usar recursos responsablemente.</p>
                    <p>Social: promover equidad y calidad de vida.</p>
                    <p>Económica: crecer de manera responsable y eficiente.</p>
                    <p>No se trata de frenar el desarrollo, sino de hacerlo de manera equilibrada.</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Panel 4: Cap 7 */}
            <div className="horizontal-panel w-screen shrink-0 h-full flex items-center justify-center px-6 md:px-12">
              <div className="max-w-5xl w-full flex flex-col md:flex-row gap-8 md:gap-16 items-start bg-white/5 p-8 md:p-12 rounded-[40px] backdrop-blur-md border border-white/10 shadow-2xl overflow-y-auto max-h-[85vh] custom-scrollbar">
                <div className="w-20 h-20 md:w-28 md:h-28 bg-orange-500 rounded-3xl flex items-center justify-center shrink-0 shadow-[0_0_50px_rgba(249,115,22,0.4)] md:sticky md:top-0">
                  <span className="text-4xl md:text-5xl font-black text-white">7</span>
                </div>
                <div className="flex-grow">
                  <div className="text-orange-400 font-bold uppercase tracking-widest mb-2">Capitulo 7</div>
                  <h3 className="text-3xl md:text-4xl font-black mb-6">Participación social e institucional</h3>
                  <div className="text-nature-100/90 text-base md:text-lg leading-relaxed space-y-4">
                    <p>La sustentabilidad requiere la participación de toda la sociedad. Los ciudadanos pueden adoptar hábitos responsables, organizarse y exigir políticas ambientales.</p>
                    <p>Las instituciones deben crear leyes, políticas públicas y programas que regulen actividades productivas y promuevan prácticas sostenibles.</p>
                    <p>Es una responsabilidad compartida entre gobierno, empresas y ciudadanía.</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Panel 5: Cap 8 */}
            <div className="horizontal-panel w-screen shrink-0 h-full flex items-center justify-center px-6 md:px-12">
              <div className="max-w-5xl w-full flex flex-col md:flex-row gap-8 md:gap-16 items-start bg-white/5 p-8 md:p-12 rounded-[40px] backdrop-blur-md border border-white/10 shadow-2xl overflow-y-auto max-h-[85vh] custom-scrollbar">
                <div className="w-20 h-20 md:w-28 md:h-28 bg-green-500 rounded-3xl flex items-center justify-center shrink-0 shadow-[0_0_50px_rgba(34,197,94,0.4)] md:sticky md:top-0">
                  <span className="text-4xl md:text-5xl font-black text-white">8</span>
                </div>
                <div className="flex-grow">
                  <div className="text-green-400 font-bold uppercase tracking-widest mb-2">Capitulo 8</div>
                  <h3 className="text-3xl md:text-4xl font-black mb-6">Economía y ambiente</h3>
                  <div className="text-nature-100/90 text-base md:text-lg leading-relaxed space-y-4">
                    <p>El modelo económico tradicional no considera los daños ambientales en sus costos, lo que provoca contaminación y sobreexplotación.</p>
                    <p>Se propone integrar conceptos como capital natural, economía verde y economía circular, donde los recursos se reutilicen y se reducan residuos.</p>
                    <p>La meta es que el crecimiento económico no se logre a costa del deterioro ambiental.</p>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </div>

      {/* Footer with Author Info */}
      <footer className="bg-nature-950 border-t border-nature-800 text-nature-400 py-12 text-center text-sm">
        <div className="max-w-7xl mx-auto px-6 space-y-2">
          <p className="font-bold text-nature-300 text-lg">Actividad Fundamental 1</p>
          <p className="text-base text-nature-200">Resumen realizado por Yosdav Eli Medrano Félix</p>
        </div>
      </footer>
    </main>
  );
}

export default App;
