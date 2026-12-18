// Mounts <LazyFloatPool> into every [data-float-pool] element on a static page.
import { createRoot } from "react-dom/client"
import LazyFloatPool from "./components/ui/lazy-float-pool"

document.querySelectorAll<HTMLElement>("[data-float-pool]").forEach((el) => {
  createRoot(el).render(<LazyFloatPool height={el.dataset.height || "560px"} resolution={256} touch="scroll" />)
})
