import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
// import App from "./App";
import "./index.css"; // import Tailwind CSS here
declare module "swiper/css";
declare module "swiper/css/navigation";
declare module "swiper/css/pagination";
declare module "swiper/css/autoplay";
declare module "swiper/css/effect-fade";
import "./i18n";

const rootElement = document.getElementById("root")!;
const root = createRoot(rootElement);

root.render(
  <BrowserRouter>
    {/* <App /> */}
    <div style={{
      display: 'flex',
      height: '100vh',
      justifyContent: 'center',
      alignItems: 'center',
      fontSize: '3rem',
      fontWeight: 'bold'
    }}>
      Coming Soon 🚧
    </div>
  </BrowserRouter>
);
