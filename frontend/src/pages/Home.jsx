// import Hero from '../components/Hero';
// import Stats from '../components/Stats';
// import Menu from '../components/Menu';
// import HowItWorks from '../components/HowItWorks';
// import Cta from '../components/Cta';
// import Hits from '../components/Hits';

// export default function Home() {
//   return (
//     <>
//       <Hero />
//       <Stats />
//       <Menu />
//       <Hits/>
//       <HowItWorks />
//       <Cta />
//     </>
//   );
// }


// src/pages/Home.jsx
import Hero from '../components/Hero';
import Stats from '../components/Stats';
import Menu from '../components/Menu';
import Hits from '../components/Hits';
import Combo from '../components/Combo';
import Sauces from '../components/Sauces';
import HowItWorks from '../components/HowItWorks';
import Cta from '../components/Cta';

export default function Home() {
  return (
    <>
      <Hero />
      <Stats />
      <Menu />
      <Hits />
      <Combo />
      <Sauces />
      <HowItWorks />
      <Cta />
    </>
  );
}