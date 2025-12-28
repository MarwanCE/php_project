import { BrowserRouter } from "react-router";
import "./App.css";
import ARoutes from "./routers/router";

function App() {
  return (
    <BrowserRouter>
      {/* <RouterProvider router={router} /> */}
      <ARoutes />
    </BrowserRouter>
  );
}

export default App;
