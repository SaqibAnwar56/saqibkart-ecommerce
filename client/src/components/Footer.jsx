const Footer = () => (
  <footer className="bg-gray-950 text-gray-300 mt-14">
    <div className="max-w-7xl mx-auto px-6 lg:px-10 py-14 grid sm:grid-cols-2 lg:grid-cols-5 gap-10">
      <div className="lg:col-span-2">
        <div className="text-2xl font-black text-white">SAQIB<span className="text-green-400">KART</span></div>
        <p className="mt-3 text-sm leading-7 text-gray-400 max-w-md">SAQIBKART is a full-stack ecommerce project focused on a clean customer journey, practical order management and a reliable admin control center.</p>
        <div className="mt-5 rounded-2xl border border-gray-800 bg-gray-900/60 p-4"><p className="text-xs uppercase tracking-widest text-gray-500 font-bold">About the developer</p><p className="mt-2 text-sm leading-6 text-gray-300"><b className="text-white">Saqib Anwar</b> is a software engineering student and full-stack developer who builds practical web applications with a focus on clean UI, backend APIs and real-world problem solving.</p><div className="mt-4 flex gap-3"><a className="social-pill" href="https://github.com/SaqibAnwar56" target="_blank" rel="noreferrer">GitHub</a><a className="social-pill" href="https://www.linkedin.com/in/saqib-anwar-dev" target="_blank" rel="noreferrer">LinkedIn</a></div></div>
      </div>
      <div><h3 className="font-bold text-white mb-3">Quick Links</h3><div className="space-y-2 text-sm"><a href="/">Home</a><a href="/#products">Products</a><a href="/myorders">My Orders</a><a href="/login">My Account</a></div></div>
      <div><h3 className="font-bold text-white mb-3">Customer Care</h3><div className="space-y-2 text-sm"><a href="/care/shipping">Shipping Information</a><a href="/care/returns">Returns & Refunds</a><a href="/care/faqs">FAQs</a><a href="/care/privacy">Privacy Policy</a></div></div>
      <div><h3 className="font-bold text-white mb-3">Store Promise</h3><div className="space-y-3 text-sm"><p><b className="text-white">Free delivery</b><br/>On orders of PKR 2,000+</p><p><b className="text-white">Secure checkout</b><br/>Transparent pricing with no added tax line</p><p><b className="text-white">Easy returns</b><br/>7-day returns on eligible items</p></div></div>
    </div>
    <div className="border-t border-gray-800 text-center text-xs text-gray-500 py-5">© {new Date().getFullYear()} SAQIBKART · Designed & developed by Saqib Anwar</div>
  </footer>
);
export default Footer;
