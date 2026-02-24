import HomeTitle from './HomeTitle';
import HomeWhy from './HomeWhy';
import HomeStruggle from './HomeStruggle';
import HomeFeature from './HomeFeature';
import HomeChat from './HomeChat';
import HomeResource from './HomeResource';
import HomeForum from './HomeForum';
import Footer from '../components/Footer';
import Navbar from '../components/NavBar';

function Home() {
  return (
    <div className="w-full overflow-x-hidden">
      <Navbar />
      <HomeTitle />
      <HomeWhy />
      <HomeStruggle />
      <HomeFeature />
      <HomeChat />
      <HomeResource />
      <HomeForum />
      <Footer />
    </div>
  );
}

export default Home;
