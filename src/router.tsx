import { createBrowserRouter } from "react-router-dom";
import Index from "./pages/Index";
import NotFound from "./pages/NotFound";
import RegistrationWelcome from "./pages/RegistrationWelcome";
import Workshop1 from "./pages/Workshop1";
import Workshop2 from "./pages/Workshop2";
import PanelDiscussion1 from "./pages/PanelDiscussion1";
import PanelDiscussion2 from "./pages/PanelDiscussion2";
import ClosingRemarks from "./pages/ClosingRemarks";



const router = createBrowserRouter([
  {
    path: "/",
    element: <Index />,
  },
  {
    path: "/registration",
    element: <RegistrationWelcome />,
  },
  {
    path: "/workshop-1",
    element: <Workshop1 />,
  },
  {
    path: "/workshop-2",
    element: <Workshop2 />,
  },
  {
    path: "/panel-discussion-1",
    element: <PanelDiscussion1 />,
  },
  {
    path: "/panel-discussion-2",
    element: <PanelDiscussion2 />,
  },
  {
    path: "/closing-remarks",
    element: <ClosingRemarks />,
  },
  {
    path: "*",
    element: <NotFound />,
  },
]);

export default router;
