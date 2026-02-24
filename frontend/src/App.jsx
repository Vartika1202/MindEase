import "bootstrap/dist/css/bootstrap.min.css";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import AuthProvider from "./context/AuthContext";
import ScrollToTop from "./components/ScrollToTop";
import Home from "./HomePages/Home";
import Forum from "./ForumPages/Forum";
import ForumPost from "./ForumPages/ForumPost";
import ForumNew from "./ForumPages/ForumNew";
import ForumByTag from "./ForumPages/ForumByTag";
import ForumEdit from "./ForumPages/ForumEdit";
import Resource from "./ResourcePages/Resource";
import ResourceList from "./ResourcePages/ResourceList";
import Profile from "./ProfilePages/Profile";
import LogSign from "./LogSignPages/LogSign";
import ForumPage from "./ForumPages/ForumPage";
import Chat from "./ChatPages/Chat";

function App() {
  return (
    <AuthProvider>
      <Router>
        <ScrollToTop />
        <Routes>
  <Route path="/" element={<Home />} />

  <Route path="/forum" element={<Forum />}>
    <Route index element={<ForumPage />} />
    <Route path="new" element={<ForumNew />} />
    <Route path="post/:id" element={<ForumPost />} />
    <Route path="tag/:tag" element={<ForumByTag />} />
    <Route path="edit/:id" element={<ForumEdit />} />
  </Route>

  <Route path="/resource" element={<Resource />} />
  <Route path="/resources/:type" element={<ResourceList />} />
  <Route path="/profile" element={<Profile />} />
  <Route path="/login" element={<LogSign />} />
  <Route path="/chat" element={<Chat />} />
</Routes>
      </Router>
    </AuthProvider>
  );
}

export default App;
