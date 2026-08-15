import { Nav } from "@/components/nav";
import { HeroMolde } from "@/components/hero-molde";
import { Kits, Caja, Pesebres, Piezas } from "@/components/secciones-tienda";
import {
  Restauracion,
  Taller,
  Proceso,
  EnvioProtegido,
  Aula,
  Faq,
  Cierre,
} from "@/components/secciones-taller";
import { Footer } from "@/components/footer";

export default function Home() {
  return (
    <>
      <Nav />
      <main>
        <HeroMolde />
        <Kits />
        <Caja />
        <Pesebres />
        <Piezas />
        <Restauracion />
        <Taller />
        <Proceso />
        <EnvioProtegido />
        <Aula />
        <Faq />
        <Cierre />
      </main>
      <Footer />
    </>
  );
}
