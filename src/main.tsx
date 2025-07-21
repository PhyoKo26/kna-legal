import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import App from "./App";
import "./index.css"; // import Tailwind CSS here
declare module "swiper/css";
declare module "swiper/css/navigation";
declare module "swiper/css/pagination";
declare module "swiper/css/autoplay";
declare module "swiper/css/effect-fade";
import "./i18n";

const rootElement = document.getElementById("root")!;
const root = createRoot(rootElement);

function Root() {
  return (
    <BrowserRouter>
      <App />
    </BrowserRouter>
  );
}

root.render(<Root />);
