import { Route, Switch } from "wouter";
import { Toaster } from "sonner";
import { LanguageProvider } from "@/contexts/LanguageContext";
import Home from "@/pages/Home";
import ArticlePage from "@/pages/Article";
import AdminPage from "@/pages/Admin";
function App(){return <LanguageProvider><Toaster richColors position="top-right"/><Switch><Route path="/" component={Home}/><Route path="/insights/:slug" component={ArticlePage}/><Route path="/admin" component={AdminPage}/><Route><Home/></Route></Switch></LanguageProvider>}
export default App;
