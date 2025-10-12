
import './App.css';

import Nav from './components/Nav.jsx'
import { BrowserRouter , Routes, Route } from 'react-router-dom';
import Shop from './pages/Shop.jsx';
import ShopCategory from './pages/ShopCategory.jsx';


import ShopRandomBuys from './pages/ShopRandomBuys.jsx';

import Footer from './components/Footer/Footer.jsx';
import Article_banner from '../src/assets/Article_banner.png'

import Lawnmowers from './pages/lawnmowers.jsx';
import GardenFurniture from './pages/GardenFurniture.jsx';
import GardenLighting from './pages/GardenLighting.jsx';
import Sheds from './pages/Sheds.jsx'
import Gazebo from './pages/Gazebo.jsx'
import SportsCategory from './pages/SportsCategory.jsx'
import Swimmingpools from './pages/Swimmingpools.jsx';
import Swings from './pages/Swings.jsx';
import BBQ from './pages/BBQ.jsx'
import GardenTools from './pages/GardenTools.jsx';
import Camping from './pages/Camping.jsx'
import Trampolines from './pages/Trampolines.jsx';
import Cycling from './pages/Cycling.jsx'
import Football from './pages/Football.jsx'
import Fishing from './pages/Fishing.jsx'
import Golf from './pages/Golf.jsx'
import Basketball from './pages/Basketball.jsx';
import Boxing from './pages/Boxing.jsx';
import Tennis from './pages/Tennis.jsx';
import Rugby from './pages/Rugby.jsx';
import MobileNav from './components/MobileNav/MobileNav.jsx'
import Slides from './pages/Slides.jsx';
import ClimbingFrames from './pages/ClimbingFrames.jsx';
import GardenSwings from './pages/GardenSwings.jsx';
import BlogPost from './pages/BlogPost.jsx';
import Blogs from './pages/Blogs.jsx';




function App() {
  return (
  <div className="App">
    <BrowserRouter>
    <Nav />
    <MobileNav/>
    <Routes>
      <Route path='/' element={<Shop />}/>
      <Route path='/ShopCategory' element={<ShopCategory category='Category' />}/>
      <Route path='/ShopRandomBuys' element={<ShopRandomBuys category='random' />}/>
      <Route path='/Blogs' element = {<Blogs category='blogs' />} />
      
      <Route path="/blogpost" element= {<BlogPost/>}>
        <Route path=':blogpostId' element ={<BlogPost/>}/>
      </Route>
      
      <Route path='/lawnmowers' element={<Lawnmowers banner={Article_banner} category='lawnmowers' />}/>
      <Route path='/gardenfurniture' element={<GardenFurniture banner={Article_banner} category='gardenfurniture' />}/>
      <Route path='/gardenlighting' element={<GardenLighting banner={Article_banner} category='gardenlighting' />}/>
      <Route path='/sheds' element={<Sheds banner={Article_banner} category='sheds' />}/>
      <Route path='/gazebos' element={<Gazebo banner={Article_banner} category='gazebos' />}/>
      <Route path='/sportscategory' element={<SportsCategory banner={Article_banner} category='sportscategory' />}/>
      <Route path='/camping' element={<Camping banner={Article_banner} category='camping' />}/>
      <Route path='/swimmingpools' element={<Swimmingpools banner={Article_banner} category='swimmingpools' />}/>
      <Route path='/bbqs' element={<BBQ banner={Article_banner} category='bbqs' />}/>
      <Route path='/swings' element={<Swings banner={Article_banner} category='swings' />}/>
      <Route path='/trampolines' element={<Trampolines banner={Article_banner} category='trampolines' />}/>
      <Route path='/gardentools' element={<GardenTools banner={Article_banner} category='gardentools' />}/>
      <Route path='/cycling' element={<Cycling banner={Article_banner} category='cycling' />}/>
      <Route path='/football' element={<Football banner={Article_banner} category='football' />}/>
      <Route path='/basketball' element={<Basketball banner={Article_banner} category='basketball' />}/>
      <Route path='/boxing' element={<Boxing banner={Article_banner} category='boxing' />}/>
      
      <Route path='/tennis' element={<Tennis banner={Article_banner} category='tennis' />}/>
      <Route path='/rugby' element={<Rugby banner={Article_banner} category='rugby' />}/>
      <Route path='/fishing' element={<Fishing banner={Article_banner} category='fishing' />}/>
      <Route path='/golf' element={<Golf banner={Article_banner} category='golf' />}/>
      <Route path='/gardenswings' element={<GardenSwings banner={Article_banner} category='gardenswings' />}/>
      <Route path='/slides' element={<Slides banner={Article_banner} category='slides' />}/>
      <Route path='/climbingframes' element={<ClimbingFrames banner={Article_banner} category='climbingframes' />}/>
      
      
    </Routes>
    <Footer />
    </BrowserRouter>
   </div>
);
}

export default App;
