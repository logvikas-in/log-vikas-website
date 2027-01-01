
import { Routes, Route } from "react-router-dom";

import Header from "./Components/Header";
import Footer from "./Components/Footer";
import ChatAssistant from "./Components/ChatAssistant";

import Home from "./Pages/Home";
import About from "./Pages/About";
import Training from "./Pages/Training";
import TrainingTestimonials from "./Pages/TrainingTestimonials";
import TrainingProposal from "./Pages/TrainingProposal";
import Marketing from "./Pages/Marketing";
import MarketingProposal from "./Pages/MarketingProposal";
import ReadGrow from "./Pages/ReadGrow";
import AdminLogin from "./Pages/AdminLogin";
import AdminBlogs from "./Pages/AdminBlogs";
import AdminNewBlog from "./Pages/AdminNewBlog";
import BlogArticle from "./Pages/BlogArticle";
import ForgotPassword from "./Pages/ForgotPassword";
import AdminUpdatePassword from "./Pages/AdminUpdatePassword";
import LetsTalk from "./Pages/LetsTalk";
import Shopping from "./Pages/Shopping";

function App() {
  return (
    <>
      <Header />

      <main>
        <Routes>
          <Route path="/" element={<Home />} />

          <Route path="/about" element={<About />} />

          <Route path="/training" element={<Training />} />

          <Route
            path="/training-testimonials"
            element={<TrainingTestimonials />}
          />

          <Route
            path="/training-proposal"
            element={<TrainingProposal />}
          />

          <Route path="/marketing" element={<Marketing />} />

          <Route
            path="/marketing-proposal"
            element={<MarketingProposal />}
          />

          <Route path="/read-grow" element={<ReadGrow />} />
           <Route path="/admin/login" element={<AdminLogin />} />
           <Route path="/admin/blogs" element={<AdminBlogs/>} />
           <Route path="/admin/blogs/new" element={<AdminNewBlog />} />
           <Route path="/read-grow/:slug" element={<BlogArticle/>} />
           <Route path="/admin/forgot-password" element={<ForgotPassword />} />
           <Route path="/admin/update-password"element={<AdminUpdatePassword />}/>
           <Route path="/lets-talk" element={<LetsTalk />} />
           <Route path="/shopping" element={<Shopping/>} />
        </Routes>
      </main>

      <Footer />

      <ChatAssistant />
    </>
  );
}

export default App;
